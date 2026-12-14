import type {
    GSReverbParameter,
    GSReverbProcessor
} from "../interface/gs_reverb_processor";
import { DattorroReverb } from "./dsp/dattorro";
import { DelayLine, WRITTEN_MASK } from "../../dsp/delay_line";
import { FirstOrderFilter, FLUSH } from "../../dsp/first_order_filter";
import { LEVEL_UNITY, SendInput } from "./dsp/blocks/send_input";
import { HARDWARE_RATE } from "./dsp/hardware";
import { GS_SENDS_GAIN } from "../../../synth_constants";

/**
 * The lines an output tap can read: the diffuser's four allpasses, then per tank its first allpass, first delay,
 * second allpass and second delay. An allpass line holds the allpass's sum node.
 */
const LINES = {
    diffuser1: 0,
    diffuser2: 1,
    diffuser3: 2,
    diffuser4: 3,
    leftAllpass1: 4,
    leftDelay1: 5,
    leftAllpass2: 6,
    leftDelay2: 7,
    rightAllpass1: 8,
    rightDelay1: 9,
    rightAllpass2: 10,
    rightDelay2: 11
} as const;
type Line = (typeof LINES)[keyof typeof LINES];

/**
 * An output tap: a line and its delay in 32 kHz samples.
 */
type Tap = [line: Line, delay: number];

/**
 * The delays of one tank in 32 kHz samples, in signal order.
 */
interface TankLengths {
    allpass1: number;
    delay1: number;
    allpass2: number;
    delay2: number;
}

interface TankSetup extends TankLengths {
    /**
     * The pole of the damping low pass at 32 kHz.
     */
    damping: number;
}

/**
 * A reverb character. Delays are in 32 kHz samples, as the Sound Canvas holds them.
 */
interface ReverbCharacter {
    /**
     * The gain into the pre delay.
     */
    inputGain: number;
    /**
     * The diffuser's four stages.
     */
    diffuser: [number, number, number, number];
    /**
     * Whether the fourth stage is an allpass like the other three, or a plain delay.
     */
    diffuser4Allpass: boolean;
    left: TankSetup;
    right: TankSetup;
    /**
     * Four taps per output, spread over both tanks (and the diffuser in the rooms).
     */
    outLeft: Tap[];
    outRight: Tap[];
}

const L = LINES;

// The poles of the three damping low passes the characters pick from
const DAMP_BRIGHT = 1 / 8;
const DAMP_MEDIUM = 2 / 8;
const DAMP_DARK = 31 / 64;

/**
 * The tanks feed back inverted, at 0.55 of the time gain. The DLL folds this into the damping filter's gain,
 * rounded to 1/64 (at pole 1/4 that is -0.55 (1 - 1/4) = -26.4/64, stored as -26/64).
 */
const DAMPING_GAIN = -0.55;

/**
 * The gain g of every allpass, H(z) = (g + z^-N) / (1 + g z^-N).
 */
const ALLPASS_GAIN = 0.5;

// Room 1 and Plate share the small tanks, Room 2, Room 3 and Hall 1 the medium ones
const SMALL_DIFFUSER: [number, number, number, number] = [323, 239, 143, 1];
const SMALL_LEFT: TankLengths = {
    allpass1: 247,
    delay1: 827,
    allpass2: 506,
    delay2: 1695
};
const SMALL_RIGHT: TankLengths = {
    allpass1: 267,
    delay1: 895,
    allpass2: 467,
    delay2: 1565
};
const MEDIUM_DIFFUSER: [number, number, number, number] = [917, 378, 111, 77];
const MEDIUM_LEFT: TankLengths = {
    allpass1: 666,
    delay1: 1914,
    allpass2: 814,
    delay2: 2340
};
const MEDIUM_RIGHT: TankLengths = {
    allpass1: 743,
    delay1: 2137,
    allpass2: 782,
    delay2: 2249
};
// Room 2 and Room 3 share their taps
const MEDIUM_TAPS_LEFT: Tap[] = [
    [L.diffuser4, 20],
    [L.leftDelay2, 585],
    [L.rightDelay1, 478],
    [L.rightDelay2, 562]
];
const MEDIUM_TAPS_RIGHT: Tap[] = [
    [L.diffuser4, 20],
    [L.leftDelay2, 1895],
    [L.rightDelay1, 1550],
    [L.rightDelay2, 1821]
];

/**
 * Room 1, Room 2, Room 3, Hall 1, Hall 2 and Plate, as Sound Canvas VA sets them up.
 */
const CHARACTERS: ReverbCharacter[] = [
    {
        // Room 1
        inputGain: 1 / 8,
        diffuser: SMALL_DIFFUSER,
        diffuser4Allpass: false,
        left: { ...SMALL_LEFT, damping: DAMP_MEDIUM },
        right: { ...SMALL_RIGHT, damping: DAMP_DARK },
        outLeft: [
            [L.leftAllpass1, 0],
            [L.leftDelay2, 942],
            [L.rightDelay1, 150],
            [L.rightDelay2, 261]
        ],
        outRight: [
            [L.leftAllpass1, 0],
            [L.leftDelay2, 283],
            [L.rightDelay1, 497],
            [L.rightDelay2, 869]
        ]
    },
    {
        // Room 2
        inputGain: 1 / 8,
        diffuser: MEDIUM_DIFFUSER,
        diffuser4Allpass: false,
        left: { ...MEDIUM_LEFT, damping: DAMP_BRIGHT },
        right: { ...MEDIUM_RIGHT, damping: DAMP_DARK },
        outLeft: MEDIUM_TAPS_LEFT,
        outRight: MEDIUM_TAPS_RIGHT
    },
    {
        // Room 3
        inputGain: 1 / 8,
        diffuser: MEDIUM_DIFFUSER,
        diffuser4Allpass: false,
        left: { ...MEDIUM_LEFT, damping: DAMP_DARK },
        right: { ...MEDIUM_RIGHT, damping: DAMP_DARK },
        outLeft: MEDIUM_TAPS_LEFT,
        outRight: MEDIUM_TAPS_RIGHT
    },
    {
        // Hall 1, the only one with twice the input (the DLL does not say why)
        inputGain: 1 / 4,
        diffuser: MEDIUM_DIFFUSER,
        diffuser4Allpass: false,
        left: { ...MEDIUM_LEFT, damping: DAMP_DARK },
        right: { ...MEDIUM_RIGHT, damping: DAMP_DARK },
        outLeft: [
            [L.leftDelay1, 1550],
            [L.leftDelay2, 1895],
            [L.rightDelay1, 534],
            [L.rightDelay2, 562]
        ],
        outRight: [
            [L.leftDelay1, 478],
            [L.leftDelay2, 585],
            [L.rightDelay1, 1730],
            [L.rightDelay2, 1821]
        ]
    },
    {
        // Hall 2
        inputGain: 1 / 8,
        diffuser: [926, 381, 112, 1],
        diffuser4Allpass: true,
        left: {
            allpass1: 774,
            delay1: 2227,
            allpass2: 950,
            delay2: 2731,
            damping: DAMP_DARK
        },
        right: {
            allpass1: 860,
            delay1: 2474,
            allpass2: 909,
            delay2: 1989,
            damping: DAMP_DARK
        },
        outLeft: [
            [L.leftDelay1, 1803],
            [L.leftDelay2, 2212],
            [L.rightDelay1, 618],
            [L.rightDelay2, 384]
        ],
        outRight: [
            [L.leftDelay1, 556],
            [L.leftDelay2, 682],
            [L.rightDelay1, 2003],
            [L.rightDelay2, 1734]
        ]
    },
    {
        // Plate
        inputGain: 1 / 8,
        diffuser: SMALL_DIFFUSER,
        diffuser4Allpass: true,
        left: { ...SMALL_LEFT, damping: DAMP_BRIGHT },
        right: { ...SMALL_RIGHT, damping: DAMP_MEDIUM },
        outLeft: [
            [L.leftDelay1, 459],
            [L.leftDelay2, 942],
            [L.rightDelay1, 150],
            [L.rightDelay2, 261]
        ],
        outRight: [
            [L.leftDelay1, 138],
            [L.leftDelay2, 283],
            [L.rightDelay1, 497],
            [L.rightDelay2, 869]
        ]
    }
];

/**
 * Characters 0 to 5 run the tanks, these two run a single feedback delay line.
 */
const CHARACTER_DELAY = 6;
const CHARACTER_PANNING_DELAY = 7;
/**
 * The pre v4.4.11 GS Reverb.
 */
const CHARACTER_DATTORRO = 8;

/**
 * The pre v4.4.11 GS Reverb's output gain per LEVEL step.
 * It is tuned without the gain of the GS sends, so we take it out.
 */
const DATTORRO_LEVEL_GAIN = 1 / (345 * GS_SENDS_GAIN);

// The longest any character makes each line, in 32 kHz samples
const MAX_DIFFUSER = [0, 1, 2, 3].map((stage) =>
    Math.max(...CHARACTERS.map((c) => c.diffuser[stage]))
);
const maxTank = (key: keyof TankLengths) =>
    Math.max(...CHARACTERS.flatMap((c) => [c.left[key], c.right[key]]));
const MAX_TANK: TankLengths = {
    allpass1: maxTank("allpass1"),
    delay1: maxTank("delay1"),
    allpass2: maxTank("allpass2"),
    delay2: maxTank("delay2")
};

/**
 * The longest pre delay, in ms.
 */
const MAX_PRE_DELAY = 127;

/**
 * The largest gain the reverb's feedback word holds. The time gain grows to it at REVERB TIME 108, the delay
 * characters' feedback at DELAY FEEDBACK 95 (95/64 is the same 380/256).
 */
const FEEDBACK_LIMIT = 380 / 256;
const TIME_AT_LIMIT = 108;

/**
 * The delay characters' line is `DELAY_BASE + DELAY_STEP * time` 32 kHz samples (0.4 to 445 ms).
 * The panning delay's left output sits at half the step.
 */
const DELAY_BASE = 13;
const DELAY_STEP = 112;

/**
 * The gain of the delay characters' feedback at DELAY FEEDBACK 64, where the feedback word is 1.
 * The DLL feeds back through the nearly flat low pass `-31/64 x + 1/64 y[n-1]`, this is its gain at DC.
 * The repeats come back inverted.
 */
const DELAY_FEEDBACK_GAIN = -31 / 63;

/**
 * A delay of the Sound Canvas in whole host samples, at least one.
 * @param samples The delay in 32 kHz samples.
 * @param step One 32 kHz sample in host samples.
 */
function toHostSamples(samples: number, step: number) {
    return Math.max(1, Math.round(samples * step));
}

/**
 * The longest block the reverb processes at once: a longer one goes a part at a time.
 * The lines the taps read are this much longer than their delays.
 */
const MAX_BLOCK = 1024;

/**
 * The length of a line the taps can read: its longest delay plus a block, since the taps read back over
 * the block just written.
 * @param samples The longest delay in 32 kHz samples.
 * @param step One 32 kHz sample in host samples.
 * @param maxBufferSize The longest block.
 */
function lineLength(samples: number, step: number, maxBufferSize: number) {
    return Math.ceil(samples * step) + maxBufferSize;
}

/**
 * A Schroeder allpass: w = x - g w[n-N], y = w[n-N] + g w. Its line holds w, which some taps read.
 */
class Allpass {
    public readonly line;
    public gain = ALLPASS_GAIN;
    /**
     * N - 1, since the read comes before the write.
     */
    public delay = 0;

    /**
     * @param lineLength The length its line needs, in host samples.
     */
    public constructor(lineLength: number) {
        this.line = new DelayLine(lineLength);
    }

    /**
     * @param samples N, in host samples.
     */
    public setLength(samples: number) {
        this.delay = samples - 1;
    }

    /**
     * Runs a block through the allpass, in place.
     */
    public processBlock(buffer: Float64Array, sampleCount: number) {
        const { line, gain, delay } = this;
        const { mask } = line;
        const samples = line.buffer;
        let written = line.written;
        for (let i = 0; i < sampleCount; i++) {
            const delayed = samples[(written - delay) & mask];
            const w = buffer[i] - gain * delayed;
            written = (written + 1) & WRITTEN_MASK;
            samples[written & mask] = w;
            buffer[i] = delayed + gain * w;
        }
        line.written = written;
    }
}

/**
 * One tank: allpass, delay, allpass, delay, then the damping low pass and the feedback gain back to its start.
 */
class ReverbTank {
    public readonly allpass1;
    public readonly delay1;
    public readonly allpass2;
    public readonly delay2;
    public readonly damping;
    /**
     * The gain of the way back, before the damping.
     */
    public feedback = 0;
    // N - 1 for the two delays, since they read before they write
    private delay1Read = 0;
    private delay2Read = 0;

    /**
     * @param sampleRate The sample rate, in Hertz.
     * @param step One 32 kHz sample in host samples.
     * @param maxBufferSize The longest block, which the taps read back over.
     */
    public constructor(
        sampleRate: number,
        step: number,
        maxBufferSize: number
    ) {
        const length = (samples: number) =>
            lineLength(samples, step, maxBufferSize);
        this.allpass1 = new Allpass(length(MAX_TANK.allpass1));
        this.delay1 = new DelayLine(length(MAX_TANK.delay1));
        this.allpass2 = new Allpass(length(MAX_TANK.allpass2));
        this.delay2 = new DelayLine(length(MAX_TANK.delay2));
        this.damping = new FirstOrderFilter(sampleRate);
    }

    public setup(tank: TankSetup, step: number) {
        this.allpass1.setLength(toHostSamples(tank.allpass1, step));
        this.delay1Read = toHostSamples(tank.delay1, step) - 1;
        this.allpass2.setLength(toHostSamples(tank.allpass2, step));
        this.delay2Read = toHostSamples(tank.delay2, step) - 1;
        this.damping.setDampPole(tank.damping, HARDWARE_RATE);
    }

    /**
     * Runs a block of the diffused input through the tank.
     * The tank feeds back on itself, so it goes sample by sample, with its parts written out in the loop.
     * @param input The diffused input.
     * @param sampleCount The amount of samples.
     */
    public processBlock(input: Float64Array, sampleCount: number) {
        const { allpass1, delay1, allpass2, delay2, damping, feedback } = this;
        const { line: line1, gain: gain1, delay: allpass1Delay } = allpass1;
        const { line: line2, gain: gain2, delay: allpass2Delay } = allpass2;
        const samples1 = line1.buffer;
        const mask1 = line1.mask;
        const samples2 = line2.buffer;
        const mask2 = line2.mask;
        const d1 = delay1.buffer;
        const d1Mask = delay1.mask;
        const d2 = delay2.buffer;
        const d2Mask = delay2.mask;
        const { delay1Read: d1Read, delay2Read: d2Read } = this;
        const { b0, b1, a1 } = damping;
        let { x1, y1 } = damping;
        let written1 = line1.written;
        let written2 = line2.written;
        let d1Written = delay1.written;
        let d2Written = delay2.written;
        for (let i = 0; i < sampleCount; i++) {
            const end = d2[(d2Written - d2Read) & d2Mask];
            const middle = d1[(d1Written - d1Read) & d1Mask];

            // The damping low pass
            let damped = b0 * end + b1 * x1 + a1 * y1;
            if (Math.abs(damped) < FLUSH) damped = 0;
            x1 = end;
            y1 = damped;

            // The first allpass, into the first delay
            const x = input[i] + feedback * damped;
            let delayed = samples1[(written1 - allpass1Delay) & mask1];
            let w = x - gain1 * delayed;
            written1 = (written1 + 1) & WRITTEN_MASK;
            samples1[written1 & mask1] = w;
            d1Written = (d1Written + 1) & WRITTEN_MASK;
            d1[d1Written & d1Mask] = delayed + gain1 * w;

            // The second allpass, into the second delay
            delayed = samples2[(written2 - allpass2Delay) & mask2];
            w = middle - gain2 * delayed;
            written2 = (written2 + 1) & WRITTEN_MASK;
            samples2[written2 & mask2] = w;
            d2Written = (d2Written + 1) & WRITTEN_MASK;
            d2[d2Written & d2Mask] = delayed + gain2 * w;
        }
        damping.x1 = x1;
        damping.y1 = y1;
        line1.written = written1;
        line2.written = written2;
        delay1.written = d1Written;
        delay2.written = d2Written;
    }

    public clear() {
        this.allpass1.line.clear();
        this.delay1.clear();
        this.allpass2.line.clear();
        this.delay2.clear();
        this.damping.clear();
    }
}

/**
 * The default GS Reverb implementation for {@link SpessaSynthProcessor}.
 *
 * It is modeled on the reverb of the Sound Canvas (as Sound Canvas VA runs it): a mono input through a DC blocker
 * and the PRE-LPF into a pre delay, a diffuser of four Schroeder allpasses, then two independent tanks
 * (allpass, delay, allpass, delay, a damping low pass and the time gain back to the start).
 * The stereo image comes from the output taps alone, four per side.
 * The characters differ in the delays, the taps and the damping.
 * The two delay characters are a single delay line with a feedback. The DLL's 1/4 input gain and four equal 1/4
 * taps cancel there, so neither appears.
 * Character 8 is the pre v4.4.11 GS Reverb (a Dattorro reverb tuned as Hall 2).
 *
 * The delays are the 32 kHz sample counts of the Sound Canvas, rounded to whole samples at the host rate.
 *
 * @group Synthesizer.GS Effects
 */
export class DefaultGSReverb implements GSReverbProcessor {
    /**
     * The longest its output can stay silent with an echo still inside it, in seconds
     * (the synthesizer skips it once its output has been silent for longer, see EffectGate).
     * The pre delay and the delay characters' line: the tanks' paths are shorter.
     */
    public static readonly longestSilence =
        MAX_PRE_DELAY / 1000 + (DELAY_BASE + DELAY_STEP * 127) / HARDWARE_RATE;

    private readonly sampleRate;
    /**
     * One 32 kHz sample in host samples.
     * @private
     */
    private readonly step;
    private readonly input;
    private readonly preDelayLine;
    private readonly diffuser: Allpass[];
    private readonly left;
    private readonly right;
    /**
     * The signal through the input, the pre delay and the diffuser, a block at a time.
     */
    private readonly block: Float64Array;
    /**
     * The right output's taps, summed (the left's go into `block`).
     */
    private readonly blockRight: Float64Array;
    /**
     * Every line, in `LINES` order, for the taps to read.
     * @private
     */
    private readonly lines: DelayLine[];
    // The line each output tap reads and its delay in host samples, four left, then four right
    private readonly taps: DelayLine[];
    private readonly tapDelays = new Int32Array(8);
    /**
     * The line of the delay characters.
     * @private
     */
    private readonly delayLine;
    private readonly dattorro;

    private inputGain = 0;
    private outputGain = 1;
    private preDelaySamples = 0;
    private delayCharacter = false;
    private panning = false;
    // The delay characters: the delay, the panning delay's left tap and the feedback gain
    private delaySamples = 1;
    private delayHalfSamples = 1;
    private delayFeedbackGain = 0;

    /**
     * Constructs a new default GS reverb processor.
     * @param sampleRate The sample rate, in Hertz.
     * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
     * Longer blocks are processed a part at a time.
     */
    public constructor(sampleRate: number, maxBufferSize: number) {
        this.sampleRate = sampleRate;
        const step = sampleRate / HARDWARE_RATE;
        this.step = step;
        this.input = new SendInput(sampleRate);
        this.preDelayLine = new DelayLine(
            Math.ceil((MAX_PRE_DELAY * sampleRate) / 1000)
        );
        const blockSize = Math.min(maxBufferSize, MAX_BLOCK);
        this.diffuser = MAX_DIFFUSER.map(
            (length) => new Allpass(lineLength(length, step, blockSize))
        );
        this.left = new ReverbTank(sampleRate, step, blockSize);
        this.right = new ReverbTank(sampleRate, step, blockSize);
        this.block = new Float64Array(blockSize);
        this.blockRight = new Float64Array(blockSize);
        const { left, right } = this;
        this.lines = [
            ...this.diffuser.map((stage) => stage.line),
            left.allpass1.line,
            left.delay1,
            left.allpass2.line,
            left.delay2,
            right.allpass1.line,
            right.delay1,
            right.allpass2.line,
            right.delay2
        ];
        this.taps = new Array<DelayLine>(8).fill(this.lines[0]);
        this.delayLine = new DelayLine(
            Math.ceil((DELAY_BASE + DELAY_STEP * 127) * step)
        );
        this.dattorro = new DattorroReverb(sampleRate);
        this.reset();
    }

    private _level = LEVEL_UNITY;

    public get level(): number {
        return this._level;
    }

    public set level(value: number) {
        this._level = value;
        this.outputGain = value / LEVEL_UNITY;
        this.dattorro.gain = value * DATTORRO_LEVEL_GAIN;
    }

    private _delayFeedback = 0;

    public get delayFeedback(): number {
        return this._delayFeedback;
    }

    public set delayFeedback(value: number) {
        this._delayFeedback = value;
        // DELAY FEEDBACK is the feedback word over 64
        this.delayFeedbackGain =
            DELAY_FEEDBACK_GAIN * Math.min(value / 64, FEEDBACK_LIMIT);
    }

    private _character = 0;

    public get character(): number {
        return this._character;
    }

    public set character(value: number) {
        // The lines hold the old character's sound
        if (value !== this._character) this.clear();
        this._character = value;
        this.delayCharacter =
            value === CHARACTER_DELAY || value === CHARACTER_PANNING_DELAY;
        this.panning = value === CHARACTER_PANNING_DELAY;

        // An unknown character is the first one
        const c = CHARACTERS[value] ?? CHARACTERS[0];
        const step = this.step;
        for (let stage = 0; stage < 4; stage++) {
            this.diffuser[stage].setLength(
                toHostSamples(c.diffuser[stage], step)
            );
        }
        this.diffuser[3].gain = c.diffuser4Allpass ? ALLPASS_GAIN : 0;
        this.left.setup(c.left, step);
        this.right.setup(c.right, step);
        for (let i = 0; i < 8; i++) {
            const [line, delay] = i < 4 ? c.outLeft[i] : c.outRight[i - 4];
            this.taps[i] = this.lines[line];
            this.tapDelays[i] = Math.round(delay * step);
        }
        this.inputGain = c.inputGain;
    }

    private _time = 0;

    public get time(): number {
        return this._time;
    }

    public set time(value: number) {
        this._time = value;
        value = Math.max(0, Math.min(value, 127));
        const timeGain =
            (FEEDBACK_LIMIT * Math.min(value, TIME_AT_LIMIT)) / TIME_AT_LIMIT;
        this.left.feedback = this.right.feedback = timeGain * DAMPING_GAIN;
        this.dattorro.decay = 1.2 * (0.05 + (0.65 * value) / 127);
        this.delaySamples = toHostSamples(
            DELAY_BASE + DELAY_STEP * value,
            this.step
        );
        this.delayHalfSamples = toHostSamples(
            DELAY_BASE + (DELAY_STEP / 2) * value,
            this.step
        );
    }

    private _preDelayTime = 0;

    public get preDelayTime(): number {
        return this._preDelayTime;
    }

    public set preDelayTime(value: number) {
        this._preDelayTime = value;
        this.preDelaySamples = Math.round(
            (Math.max(0, Math.min(value, MAX_PRE_DELAY)) * this.sampleRate) /
                1000
        );
        this.dattorro.preDelay = this.preDelaySamples;
    }

    private _preLowpass = 0;

    public get preLowpass(): number {
        return this._preLowpass;
    }

    public set preLowpass(value: number) {
        this._preLowpass = value;
        this.input.setPreLowPass(value);
        this.dattorro.preLPF = Math.min(
            1,
            0.2 + (7 - Math.max(0, Math.min(value, 7))) / 14
        );
    }

    /**
     * Process the effect and **adds** it to the output.
     * @param input The input buffer to process. It always starts at index 0.
     * @param outputLeft The left output buffer.
     * @param outputRight The right output buffer.
     * @param startIndex The index to start mixing at into the output buffers.
     * @param sampleCount The amount of samples to mix.
     */
    public process(
        input: Float32Array,
        outputLeft: Float32Array,
        outputRight: Float32Array,
        startIndex: number,
        sampleCount: number
    ) {
        if (this._character === CHARACTER_DATTORRO) {
            // Pre v4.4.11 GS Reverb
            // Process as is
            this.dattorro.process(
                input,
                outputLeft,
                outputRight,
                startIndex,
                sampleCount
            );
            return;
        }
        const blockSize = this.block.length;
        if (sampleCount > blockSize) {
            // Longer than the lines leave room for: a part at a time
            for (let done = 0; done < sampleCount; done += blockSize) {
                const count = Math.min(blockSize, sampleCount - done);
                this.process(
                    input.subarray(done, done + count),
                    outputLeft,
                    outputRight,
                    startIndex + done,
                    count
                );
            }
            return;
        }
        if (this.delayCharacter) {
            this.processDelay(
                input,
                outputLeft,
                outputRight,
                startIndex,
                sampleCount
            );
            return;
        }
        /*
         * A block at a time, each part in one call: a double passed to a call V8 does not inline costs it
         * an allocation, so calls per sample made ~1.5 MB of garbage a second.
         */
        const { block, preDelayLine, inputGain } = this;
        this.input.processBlock(input, block, sampleCount);
        for (let i = 0; i < sampleCount; i++) block[i] = inputGain * block[i];
        preDelayLine.delayBlock(block, this.preDelaySamples, sampleCount);
        for (let stage = 0; stage < 4; stage++) {
            this.diffuser[stage].processBlock(block, sampleCount);
        }
        this.left.processBlock(block, sampleCount);
        this.right.processBlock(block, sampleCount);
        this.addTaps(outputLeft, outputRight, startIndex, sampleCount);
    }

    public reset() {
        this.clear();
        this.level = LEVEL_UNITY;
        this.preLowpass = 0;
        this.character = 0;
        this.time = 0;
        this.delayFeedback = 0;
        this.preDelayTime = 0;
    }

    public getSnapshot(): GSReverbParameter {
        return {
            level: this._level,
            preLowpass: this._preLowpass,
            character: this._character,
            time: this._time,
            delayFeedback: this._delayFeedback,
            preDelayTime: this._preDelayTime
        };
    }

    public applySnapshot(snapshot: GSReverbParameter) {
        this.level = snapshot.level;
        this.preLowpass = snapshot.preLowpass;
        this.character = snapshot.character;
        this.time = snapshot.time;
        this.delayFeedback = snapshot.delayFeedback;
        this.preDelayTime = snapshot.preDelayTime;
    }

    private clear() {
        this.input.clear();
        this.preDelayLine.clear();
        for (const stage of this.diffuser) stage.line.clear();
        this.left.clear();
        this.right.clear();
        this.delayLine.clear();
        this.dattorro.clear();
    }

    /**
     * Adds the output taps, read back over the block just written (the lines are long enough for that).
     */
    private addTaps(
        outputLeft: Float32Array,
        outputRight: Float32Array,
        startIndex: number,
        sampleCount: number
    ) {
        const { taps, tapDelays, outputGain } = this;
        // The block is done with, so it sums the left taps
        const sumLeft = this.block;
        const sumRight = this.blockRight;
        sumLeft.fill(0, 0, sampleCount);
        sumRight.fill(0, 0, sampleCount);
        // Tap by tap, each sample still summing them in order
        for (let tap = 0; tap < 8; tap++) {
            const sum = tap < 4 ? sumLeft : sumRight;
            const { buffer, mask } = taps[tap];
            // Where this tap read after the block's first sample
            const first =
                taps[tap].written - (sampleCount - 1) - tapDelays[tap];
            for (let i = 0; i < sampleCount; i++) {
                sum[i] += buffer[(first + i) & mask];
            }
        }
        for (let i = 0; i < sampleCount; i++) {
            const o = startIndex + i;
            outputLeft[o] += sumLeft[i] * outputGain;
            outputRight[o] += sumRight[i] * outputGain;
        }
    }

    /**
     * The delay characters: one delay line that feeds back.
     * The panning delay takes its left output from the middle of the line, so the repeats alternate.
     */
    private processDelay(
        input: Float32Array,
        outputLeft: Float32Array,
        outputRight: Float32Array,
        startIndex: number,
        sampleCount: number
    ) {
        const {
            block,
            delayLine,
            delaySamples,
            delayHalfSamples,
            delayFeedbackGain,
            outputGain,
            panning
        } = this;
        this.input.processBlock(input, block, sampleCount);
        this.preDelayLine.delayBlock(block, this.preDelaySamples, sampleCount);
        const { buffer, mask } = delayLine;
        let written = delayLine.written;
        for (let i = 0; i < sampleCount; i++) {
            const echo = buffer[(written - (delaySamples - 1)) & mask];
            written = (written + 1) & WRITTEN_MASK;
            buffer[written & mask] = block[i] + delayFeedbackGain * echo;
            const o = startIndex + i;
            outputLeft[o] +=
                outputGain *
                (panning ? buffer[(written - delayHalfSamples) & mask] : echo);
            outputRight[o] += outputGain * echo;
        }
        delayLine.written = written;
    }
}
