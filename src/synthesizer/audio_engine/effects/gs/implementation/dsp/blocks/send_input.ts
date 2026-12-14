import { FirstOrderFilter } from "../../../../dsp/first_order_filter";
import { DC_BLOCKER_HZ, HARDWARE_RATE } from "../hardware";

/**
 * The system effects' LEVEL is a gain over 64, so 64 is unity and 127 almost doubles.
 * @internal
 */
export const LEVEL_UNITY = 64;

/**
 * Their sends, tap levels and the chorus feedback are gain bytes over 128, so 127 never quite reaches unity.
 * @internal
 */
export const GAIN_SCALE = 128;

/**
 * The longest block the system effects process at once: a longer one goes a part at a time.
 * @internal
 */
export const MAX_BLOCK = 1024;

/**
 * The input of the system effects (reverb, chorus, delay): a DC blocker, then the PRE-LPF.
 *
 * The PRE-LPF is the hardware's one-pole `y = (1 - B) x + B y[n-1]` at 32 kHz with B = value / 8.
 * @internal
 */
export class SendInput {
    private readonly dcBlocker: FirstOrderFilter;
    private readonly lowPass: FirstOrderFilter;

    public constructor(sampleRate: number) {
        this.dcBlocker = new FirstOrderFilter(sampleRate);
        this.dcBlocker.setHighPass(DC_BLOCKER_HZ);
        this.lowPass = new FirstOrderFilter(sampleRate);
    }

    /**
     * @param value The PRE-LPF parameter, 0 (off) to 7.
     */
    public setPreLowPass(value: number) {
        if (value <= 0) this.lowPass.setOff();
        else this.lowPass.setDampPole(Math.min(value, 7) / 8, HARDWARE_RATE);
    }

    /**
     * Filters a block of the send.
     * @param input The send.
     * @param output Where the filtered send goes.
     * @param sampleCount The amount of samples.
     */
    public processBlock(
        input: Float32Array,
        output: Float64Array,
        sampleCount: number
    ) {
        for (let i = 0; i < sampleCount; i++) output[i] = input[i];
        this.dcBlocker.processBlock(output, sampleCount);
        this.lowPass.processBlock(output, sampleCount);
    }

    public clear() {
        this.dcBlocker.clear();
        this.lowPass.clear();
    }
}
