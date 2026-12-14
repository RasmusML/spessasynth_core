/**
 * About -120 dBFS: a signal below this counts as silent.
 */
const SILENT_LEVEL = 2 ** -20;

/**
 * Stops a send effect from running while it has nothing to do.
 * A system effect runs every block, but between notes its input is silent, and once its tail has died out
 * its output is too. While the input is silent, the gate has the effect render into scratch buffers
 * (its tail), measures that and adds it to the real outputs. Once the tail has stayed silent for longer
 * than the effect can go quiet with an echo still inside it (the hold), the effect is skipped until its input
 * is not silent.
 *
 * What is left in the effect then (below -120 dBFS) stays there, as when the effects are disabled.
 * An effect with an LFO (the chorus) stands still too, so it starts again where its LFO stopped.
 * The output is all the gate sees, so an effect whose level is 0 must not be stopped (`canStop`):
 * its echoes would be kept, to play when the level comes back, instead of dying out.
 *
 * Usage, per block, with the outputs in the effect's order (a mono effect passes its input twice, and
 * unused outputs are ignored):
 * ```ts
 * if (gate.begin(input, input, sampleCount, startIndex, left, right, left, left, effect.level > 0)) {
 *     effect.process(input, gate.out0, gate.out1, gate.startIndex, sampleCount);
 *     gate.end(sampleCount);
 * }
 * ```
 */
export class EffectGate {
    // Where the effect writes this block: the outputs, or the scratch while it renders its tail
    public out0: Float32Array;
    public out1: Float32Array;
    public out2: Float32Array;
    public out3: Float32Array;
    /**
     * The start index to give the effect: its tail is rendered from 0.
     */
    public startIndex = 0;

    private readonly holdSamples: number;
    /**
     * Empty for a gate that never stops its effect.
     */
    private readonly scratch: Float32Array[];
    /**
     * Rendering into the scratch this block.
     */
    private inTail = false;
    /**
     * Still running, though the input is silent.
     */
    private running = false;
    /**
     * Samples of silent input and output so far.
     */
    private quietSamples = 0;
    // The real outputs while the tail renders
    private target0: Float32Array;
    private target1: Float32Array;
    private target2: Float32Array;
    private target3: Float32Array;
    private targetStart = 0;

    /**
     * @param sampleRate The sample rate, in Hertz.
     * @param outputs How many buffers the effect adds into, two to four: the left and right outputs
     * (written from the start index on), then other effects' inputs (written from 0).
     * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
     * @param holdSeconds The longest the effect's output can stay silent with an echo still inside it.
     * Infinity never skips the effect (for an effect the gate knows nothing of).
     */
    public constructor(
        sampleRate: number,
        outputs: number,
        maxBufferSize: number,
        holdSeconds: number
    ) {
        this.holdSamples = Math.ceil(holdSeconds * sampleRate);
        this.scratch =
            holdSeconds === Infinity
                ? []
                : Array.from(
                      { length: outputs },
                      () => new Float32Array(maxBufferSize)
                  );
        const none = new Float32Array(0);
        this.out0 = this.out1 = this.out2 = this.out3 = none;
        this.target0 = this.target1 = this.target2 = this.target3 = none;
    }

    private static isSilent(input: Float32Array, sampleCount: number) {
        for (let i = 0; i < sampleCount; i++) {
            if (Math.abs(input[i]) >= SILENT_LEVEL) return false;
        }
        return true;
    }

    /**
     * Adds a tail to an output and clears it.
     * @returns The larger of peak and the tail's peak.
     */
    private static add(
        tail: Float32Array,
        output: Float32Array,
        start: number,
        sampleCount: number,
        peak: number
    ) {
        for (let i = 0; i < sampleCount; i++) {
            const sample = tail[i];
            tail[i] = 0;
            output[start + i] += sample;
            peak = Math.max(peak, Math.abs(sample));
        }
        return peak;
    }

    /**
     * Whether the effect runs this block. If so, give it `out0` to `out3` and `startIndex`, then call `end`.
     * @param input The effect's input.
     * @param input2 Its second input, or the first again.
     * @param sampleCount The amount of samples in the block.
     * @param startIndex Where the block starts in the left and right outputs.
     * @param out0 The left output.
     * @param out1 The right output.
     * @param out2 The third output, if the effect has one.
     * @param out3 The fourth output, if the effect has one.
     * @param canStop Whether the effect may be stopped: false while its output level is 0.
     */
    public begin(
        input: Float32Array,
        input2: Float32Array,
        sampleCount: number,
        startIndex: number,
        out0: Float32Array,
        out1: Float32Array,
        out2: Float32Array,
        out3: Float32Array,
        canStop: boolean
    ) {
        if (
            this.holdSamples === Infinity ||
            !canStop ||
            !EffectGate.isSilent(input, sampleCount) ||
            !EffectGate.isSilent(input2, sampleCount)
        ) {
            this.running = true;
            this.quietSamples = 0;
            this.inTail = false;
            this.out0 = out0;
            this.out1 = out1;
            this.out2 = out2;
            this.out3 = out3;
            this.startIndex = startIndex;
            return true;
        }
        if (!this.running) return false;
        this.inTail = true;
        this.target0 = out0;
        this.target1 = out1;
        this.target2 = out2;
        this.target3 = out3;
        this.targetStart = startIndex;
        const scratch = this.scratch;
        this.out0 = scratch[0];
        this.out1 = scratch[1];
        this.out2 = scratch[2] ?? out2;
        this.out3 = scratch[3] ?? out3;
        this.startIndex = 0;
        return true;
    }

    /**
     * After the effect ran: adds its tail to the outputs, if it rendered one, and decides whether it goes on.
     * @param sampleCount The amount of samples in the block.
     */
    public end(sampleCount: number) {
        if (!this.inTail) return;
        const scratch = this.scratch;
        const start = this.targetStart;
        let peak = EffectGate.add(
            scratch[0],
            this.target0,
            start,
            sampleCount,
            0
        );
        peak = EffectGate.add(
            scratch[1],
            this.target1,
            start,
            sampleCount,
            peak
        );
        // Other effects' inputs start at 0
        if (scratch.length > 2) {
            peak = EffectGate.add(
                scratch[2],
                this.target2,
                0,
                sampleCount,
                peak
            );
        }
        if (scratch.length > 3) {
            peak = EffectGate.add(
                scratch[3],
                this.target3,
                0,
                sampleCount,
                peak
            );
        }
        if (peak >= SILENT_LEVEL) {
            this.quietSamples = 0;
            return;
        }
        this.quietSamples += sampleCount;
        if (this.quietSamples > this.holdSamples) this.running = false;
    }
}
