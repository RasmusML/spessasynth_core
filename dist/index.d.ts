/**
 * The formats {@link AudioFiles.writeWAV} can write.
 * - `u8` - unsigned 8-bit integers
 * - `s16le` - signed 16-bit integers
 * - `s24le` - signed 24-bit integers
 * - `f32le` - 32-bit floats
 *
 * @group Utilities
 */
export type WaveWriteFormat = "u8" | "s16le" | "s24le" | "f32le";
/**
 * The formats {@link AudioFiles.readWAV} can read, and that samples play in. These are the ones of {@link WaveWriteFormat} and:
 * - `s32le` - signed 32-bit integers
 * - `f64le` - 64-bit floats
 * - `alaw` - 8-bit A-law, found in some DLS files
 *
 * @group Utilities
 */
export type WaveFormat = WaveWriteFormat | "s32le" | "f64le" | "alaw";
/**
 * How the raw data of a sample stores its audio, as {@link AudioFiles.getFormat} reads it from the headers.
 * - one of {@link WaveFormat} - 16-bit points (`s16le`) or a mono WAV file in that format
 * - `vorbis` - a mono Ogg Vorbis stream
 * - `other` - data that core can't play, such as a stereo or damaged file, ADPCM or FLAC. It plays as silence.
 *
 * A sample can still play as silence when an Ogg Vorbis stream turns out to be damaged.
 * [Sample Data](../../docs/extra/sample-data.md) lists what the sound bank writers do with each format.
 *
 * @group Utilities
 */
export type AudioFileFormat = WaveFormat | "vorbis" | "other";
/**
 * Options for writing a WAVE file.
 *
 * @group Utilities
 */
export interface WaveWriteOptions {
  /**
   * The format of the written audio. A format that can only be read is written as the closest one:
   * A-law becomes `s16le`, 32-bit integers and 64-bit floats become `f32le`.
   */
  format: WaveFormat;
  /**
   * If true, the gain of the entire song will be adjusted,
   * so the loudest sample (by absolute value) becomes the largest value of the format. Recommended.
   * Without it, the values are kept, and the ones that don't fit the format are limited.
   */
  normalizeAudio: boolean;
  /**
   * The loop start, in sample points. Undefined if no loop should be written.
   * The loop is written using the `cue ` chunk.
   */
  loopStart?: number;
  /**
   * The loop end, in sample points. _Exclusive_. Undefined if no loop should be written.
   */
  loopEnd?: number;
  /**
   * The metadata to write into the file.
   *
   * The metadata uses the `INFO` chunk to write the information.
   * It is encoded with `utf-8`
   */
  metadata: Partial<WaveMetadata>;
}
/**
 * The result of reading a WAVE file with {@link AudioFiles.readWAV}.
 * The fields have the same names as in {@link WaveWriteOptions}, so it can be passed to {@link AudioFiles.writeWAV} as the options.
 *
 * @group Utilities
 */
export interface WaveReadResult {
  /**
   * The PCM audio data, one array per channel.
   */
  audioData: Float32Array[];
  /**
   * The sample rate, in Hertz.
   */
  sampleRate: number;
  /**
   * The format the audio had in the file.
   */
  format: WaveFormat;
  /**
   * The loop start, in sample points. Undefined if the file has no loop.
   */
  loopStart?: number;
  /**
   * The loop end, in sample points. _Exclusive_. Undefined if the file has no loop.
   */
  loopEnd?: number;
  /**
   * The metadata of the file, only the fields it has.
   */
  metadata: Partial<WaveMetadata>;
}
/**
 * Metadata of a WAVE file.
 *
 * @group Utilities
 */
export interface WaveMetadata {
  /**
   * The song's title.
   * This writes to the `INAM` chunk.
   */
  title: string;
  /**
   * The song's artist.
   * This writes to the `IART` chunk.
   */
  artist: string;
  /**
   * The song's album.
   * This writes to the `IPRD` chunk.
   */
  album: string;
  /**
   * The song's genre.
   * This writes to the `IGNR` chunk.
   */
  genre: string;
}
/**
 * Indexed_array.ts
 * purpose: extends Uint8Array with a currentIndex property.
 */
/**
 * This class extends a generic `Uint8Array` with a current index for sequential reading.
 *
 * @group Utilities
 */
export declare class IndexedByteArray extends Uint8Array {
  /**
   * The current index of the array.
   */
  currentIndex: number;
  /**
   * Returns a section of an array.
   * @param start The beginning of the specified portion of the array.
   * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
   */
  slice(start?: number, end?: number): IndexedByteArray;
  /**
   * Gets a new IndexedByteArray view of the ArrayBuffer store for this array, referencing the elements
   * at begin, inclusive, up to end, exclusive.
   * @param begin The index of the beginning of the array.
   * @param end The index of the end of the array.
   * @privateRemarks
   * JSDoc copied from es5 type declarations
   */
  subarray(begin?: number, end?: number): IndexedByteArray;
}
/**
 * Reads number as Big endian.
 * @param dataArray the array to read from.
 * @param bytesAmount the number of bytes to read.
 * @param offset the offset to start reading from.
 * @returns the number.
 */
declare function readBigEndian(dataArray: number[] | ArrayLike<number>, bytesAmount: number, offset?: number): number;
/**
 * Reads the number as little endian from an IndexedByteArray.
 * @param dataArray the array to read from.
 * @param bytesAmount the number of bytes to read.
 * @returns the number.
 */
declare function readLittleEndianIndexed(dataArray: IndexedByteArray, bytesAmount: number): number;
/**
 * Reads the number as little endian.
 * @param dataArray the array to read from.
 * @param bytesAmount the number of bytes to read.
 * @param offset the offset to start reading at.
 * @returns the number.
 */
declare function readLittleEndian(dataArray: number[] | ArrayLike<number>, bytesAmount: number, offset?: number): number;
/**
 * Reads bytes as an ASCII string. This version works with any numeric array.
 * @param dataArray the array to read from.
 * @param bytes the amount of bytes to read.
 * @param offset the offset in the array to start reading from.
 * @returns the string.
 */
declare function readBinaryString(dataArray: ArrayLike<number>, bytes?: number, offset?: number): string;
/**
 * Reads bytes as an ASCII string from an IndexedByteArray.
 * @param dataArray the IndexedByteArray to read from.
 * @param bytes the amount of bytes to read.
 * @returns the string.
 */
declare function readBinaryStringIndexed(dataArray: IndexedByteArray, bytes: number): string;
/**
 * Reads VLQ from a MIDI byte array.
 * @param midiByteArray the array to read from.
 * @returns the number.
 */
declare function readVariableLengthQuantity(midiByteArray: IndexedByteArray): number;
declare namespace audio_files_d_exports {
  export { getFormat, isCompressed, readWAV, writeWAV };
}
/**
 * Reads a WAV file into PCM audio data, the counterpart of {@link writeWAV}.
 *
 * It reads all the formats of {@link WaveFormat}, including `WAVE_FORMAT_EXTENSIBLE` files.
 * The loop is read from the first loop of the `smpl` chunk. Without one, a `cue ` chunk with exactly two points
 * is taken as the loop start and end, which is how {@link writeWAV} writes it.
 *
 * @param file The binary WAV file.
 * @returns The audio data as 32-bit floats, its format in the file, the sample rate, the loop and the metadata.
 * @throws Error if the file is not a valid or supported WAV file.
 */
declare function readWAV(file: ArrayBuffer | Uint8Array): WaveReadResult;
/**
 * Converts PCM audio data into a fully valid WAV file.
 *
 * The metadata uses the `INFO` chunk to write the information. It is encoded with `utf-8`.
 *
 * > **Tip**
 * >
 * > To write the audio of {@link readWAV} without changing it, turn `normalizeAudio` off:
 * > `AudioFiles.writeWAV(wav.audioData, wav.sampleRate, { ...wav, normalizeAudio: false })`
 *
 * @example
 * Refer to `examples/midi_to_wav_node.ts` for an example of rendering audio data to a WAV file.
 *
 * @param audioData The PCM audio data. For stereo, pass `[leftData, rightData]`.
 * @param sampleRate The sample rate, in Hertz.
 * @param options Additional options for writing the file.
 * @returns The binary file.
 * @throws Error if the file would be larger than 4 GB.
 */
declare function writeWAV(audioData: Float32Array[], sampleRate: number, options?: Partial<WaveWriteOptions>): ArrayBuffer;
/**
 * Tells how the raw data of a sample stores its audio, from its headers only. Nothing is decoded.
 *
 * > **Tip**
 * >
 * > [Sample Data](../../../docs/extra/sample-data.md) lists what each format is and what the sound bank
 * > writers do with it.
 *
 * @param rawData The raw data of a sample, see {@link BasicSample.getRawData}.
 * Core reads the headers of an array only once, so its bytes must not change after this.
 * @returns The format, see {@link AudioFileFormat}.
 */
declare function getFormat(rawData: Int16Array | Uint8Array): WaveFormat | "vorbis" | "other";
/**
 * Tells if the raw data of a sample is compressed, from its headers only: an Ogg Vorbis stream, an A-law WAV file,
 * or data that core can't play, which may hold any kind of compression.
 * SoundFont 3 files store compressed data unchanged and the rest as 16-bit points.
 *
 * @param rawData The raw data of a sample, see {@link BasicSample.getRawData}.
 * Undefined, for a sample without raw data, isn't compressed.
 * Core reads the headers of an array only once, so its bytes must not change after this.
 * @returns If the data is compressed.
 */
declare function isCompressed(rawData: Int16Array | Uint8Array | undefined): boolean;
/**
 * Deprecated.ts
 * purpose: the old names of the WAV functions, outside of the AudioFiles namespace. They are removed in 4.5.0
 */
/**
 * Converts PCM audio data into a fully valid wave file.
 * @param audioData The PCM audio data. For stereo, pass `[leftData, rightData]`.
 * @param sampleRate The sample rate, in Hertz.
 * @param options Additional options for writing the file.
 * @returns The binary file.
 * @deprecated Use {@link AudioFiles.writeWAV}, which works the same. This function is removed in 4.5.0.
 *
 * @group Utilities
 */
export declare function audioToWav(audioData: Float32Array[], sampleRate: number, options?: Partial<WaveWriteOptions>): ArrayBuffer;
/**
 * Reads a WAVE file into PCM audio data.
 * @param file The binary WAVE file.
 * @returns The audio data as 32-bit floats, its format in the file, the sample rate, the loop and the metadata.
 * @deprecated Use {@link AudioFiles.readWAV}, which works the same. This function is removed in 4.5.0.
 *
 * @group Utilities
 */
export declare function wavToAudio(file: ArrayBuffer | Uint8Array): WaveReadResult;
/**
 * SpessaSynth can print out additional info to the console or print nothing at all.
 *
 * This class manages the log level of `spessasynth_core`.
 *
 * > **Tip**
 * >
 * > You can log information as `spessasynth_core` by calling the console-like methods,
 * > such as `.info`, `.warn`, `.group`, etc.
 *
 * @group Utilities
 */
export declare class SpessaLog {
  /**
   * The most verbose log level, prints out a lot of small details.
   * Disabled by default.
   */
  static infoEnabled: boolean;
  /**
   * The default log level, prints out warnings for unexpected and erroneous behavior.
   */
  static warnEnabled: boolean;
  /**
   * If grouping of the log messages is allowed. Recommended for the `info` verbosity level.
   */
  static groupEnabled: boolean;
  /**
   * The log functions that get called with the data.
   * By default, they use `console` object.
   *
   * This may be overridden to capture the spessasynth log data.
   */
  static logFunctions: {
    info: (...data: any[]) => void;
    warn: (...data: any[]) => void;
    group: (...data: any[]) => void;
    groupEnd: () => void;
    groupCollapsed: (...data: any[]) => void;
  };
  /**
   * Enables or disables logging at various levels.
   * All the input variables are booleans corresponding to the things SpessaSynth logs.
   * @param enableInfo enables info: all general info such as parsing sound banks, MIDI files, RPN changes,
   * messages unrecognized by the synthesizer, etc.
   * @param enableWarn enables warning: unexpected and erroneous behavior, such as invalid data or missing presets.
   * @param enableGroup enables groups: the groups for parsing the sound banks and MIDI files.
   */
  static setLogLevel(enableInfo: boolean, enableWarn: boolean, enableGroup: boolean): void;
  /**
   * Equivalent to `console.info` when `infoEnabled`. Disabled by default
   * @param message
   */
  static info(...message: unknown[]): void;
  /**
   * Equivalent to `console.warn` when `warnEnabled`.
   * @param message
   */
  static warn(...message: unknown[]): void;
  /**
   * Equivalent to `console.group` when `groupEnabled`.
   * @param message
   */
  static group(...message: unknown[]): void;
  /**
   * Equivalent to `console.groupCollapsed` when `groupEnabled`.
   * @param message
   */
  static groupCollapsed(...message: unknown[]): void;
  /**
   * Equivalent to `console.groupEnd` when `groupEnabled`.
   */
  static groupEnd(): void;
}
/**
 * All SoundFont2 Generator enumerations.
 *
 * Also see [Generator Types](../../../docs/extra/generator-types.md).
 *
 * @group Sound Banks.Generators
 */
export declare const GeneratorTypes: Readonly<{
  readonly invalid: -1;
  readonly startAddrsOffset: 0;
  readonly endAddrOffset: 1;
  readonly startloopAddrsOffset: 2;
  readonly endloopAddrsOffset: 3;
  readonly startAddrsCoarseOffset: 4;
  readonly modLfoToPitch: 5;
  readonly vibLfoToPitch: 6;
  readonly modEnvToPitch: 7;
  readonly initialFilterFc: 8;
  readonly initialFilterQ: 9;
  readonly modLfoToFilterFc: 10;
  readonly modEnvToFilterFc: 11;
  readonly endAddrsCoarseOffset: 12;
  readonly modLfoToVolume: 13;
  readonly chorusEffectsSend: 15;
  readonly reverbEffectsSend: 16;
  readonly pan: 17;
  readonly delayModLFO: 21;
  readonly freqModLFO: 22;
  readonly delayVibLFO: 23;
  readonly freqVibLFO: 24;
  readonly delayModEnv: 25;
  readonly attackModEnv: 26;
  readonly holdModEnv: 27;
  readonly decayModEnv: 28;
  readonly sustainModEnv: 29;
  readonly releaseModEnv: 30;
  readonly keyNumToModEnvHold: 31;
  readonly keyNumToModEnvDecay: 32;
  readonly delayVolEnv: 33;
  readonly attackVolEnv: 34;
  readonly holdVolEnv: 35;
  readonly decayVolEnv: 36;
  readonly sustainVolEnv: 37;
  readonly releaseVolEnv: 38;
  readonly keyNumToVolEnvHold: 39;
  readonly keyNumToVolEnvDecay: 40;
  readonly instrument: 41;
  readonly keyRange: 43;
  readonly velRange: 44;
  readonly startloopAddrsCoarseOffset: 45;
  readonly keyNum: 46;
  readonly velocity: 47;
  readonly initialAttenuation: 48;
  readonly endloopAddrsCoarseOffset: 50;
  readonly coarseTune: 51;
  readonly fineTune: 52;
  readonly sampleID: 53;
  readonly sampleModes: 54;
  readonly scaleTuning: 56;
  readonly exclusiveClass: 57;
  readonly overridingRootKey: 58;
  readonly endOper: 60;
  readonly filterType: 61;
  readonly maxFilterFc: 62;
  readonly filterQOffset: 63;
  readonly vibLfoToFilterFc: 64;
  readonly vibLfoToVolume: 65;
  readonly modLfoToAmplitude: 66;
  readonly vibLfoToAmplitude: 67;
  readonly fadeModLFO: 68;
  readonly fadeVibLFO: 69;
  readonly modLfoWaveform: 70;
  readonly vibLfoWaveform: 71;
  readonly modLfoStartPhase: 72;
  readonly vibLfoStartPhase: 73;
  readonly modEnv2ToPitch: 74;
  readonly modEnv2ToFilterFc: 75;
  readonly delayModEnv2: 76;
  readonly attackModEnv2: 77;
  readonly holdModEnv2: 78;
  readonly decayModEnv2: 79;
  readonly sustainModEnv2: 80;
  readonly releaseModEnv2: 81;
  readonly keyNumToModEnv2Hold: 82;
  readonly keyNumToModEnv2Decay: 83;
  readonly decay2VolEnv: 84;
  readonly sustain2VolEnv: 85;
  readonly gain: 86;
  readonly delayVoice: 87;
  readonly ignoreNoteOff: 88;
  readonly variationEffectsSend: 89;
  readonly instrumentMSB: 90;
  readonly sampleIDMSB: 91;
}>;
/**
 * @inheritDoc GeneratorTypes
 *
 * @group Sound Banks.Generators
 */
export type GeneratorType = (typeof GeneratorTypes)[keyof typeof GeneratorTypes];
/**
 * The highest generator type number, including the non-standard generators.
 *
 * @group Sound Banks.Generators
 */
export declare const MAX_GENERATOR: number;
/**
 * The amount of generator types, including the non-standard generators.
 * Useful for allocating arrays indexed by {@link GeneratorType}.
 *
 * @group Sound Banks.Generators
 */
export declare const GENERATORS_AMOUNT: number;
/**
 * Represents a single generator's range and default value.
 *
 * @group Sound Banks.Generators
 */
export interface GeneratorLimit {
  /**
   * Minimum value for this generator type.
   */
  min: number;
  /**
   * Maximum allowed value for this generator type.
   */
  max: number;
  /**
   * Default value for this generator type.
   */
  def: number;
  /**
   * SoundFont2 NRPN scale factor for this generator type.
   */
  nrpn: number;
}
/**
 * Limits and defaults for all the {@link BasicSoundBank} generator types.
 *
 * @group Sound Banks.Generators
 */
export declare const GeneratorLimits: Readonly<Record<GeneratorType, GeneratorLimit>>;
/**
 * All SF2 Sample Types.
 *
 * The only ones that are properly defined are mono, left and right.
 *
 * @group Sound Banks.Samples
 */
export declare const SampleTypes: {
  readonly monoSample: 1;
  readonly rightSample: 2;
  readonly leftSample: 4;
  readonly linkedSample: 8;
  readonly romMonoSample: 32769;
  readonly romRightSample: 32770;
  readonly romLeftSample: 32772;
  readonly romLinkedSample: 32776;
};
/**
 * @inheritDoc SampleTypes
 *
 * @group Sound Banks.Samples
 */
export type SampleType = (typeof SampleTypes)[keyof typeof SampleTypes];
/**
 * All SF2 {@link Modulator} controller sources.
 * These values are mapped on the range from 0 to 1 (or -1 to 1 for bipolar transform) with the transform specified.
 *
 * @group Sound Banks.Modulators
 */
export declare const ModulatorControllerSources: {
  /**
   * Value is equal to 1.
   */
  readonly noController: 0;
  /**
   * Velocity of the note on event associated with the voice.
   */
  readonly noteOnVelocity: 2;
  /**
   * MIDI note number of the note on event associated with the voice.
   */
  readonly noteOnKeyNum: 3;
  /**
   * Current poly pressure on the same note as the voice.
   */
  readonly polyPressure: 10;
  /**
   * Current channel pressure on the channel.
   */
  readonly channelPressure: 13;
  /**
   * The current pitch wheel value on the channel.
   */
  readonly pitchWheel: 14;
  /**
   * The current pitch wheel range (where 1 means 128 semitones) on the channel.
   */
  readonly pitchWheelRange: 16;
  /**
   * The current modulation depth range (RPN 5) on the channel, where 16 semitones is full.
   * The default modulation wheel to vibrato modulator uses it as its amount source.
   */
  readonly modulationDepthRange: 17;
  /**
   * Unsupported and discarded if encountered.
   */
  readonly link: 127;
};
/**
 * @inheritDoc ModulatorControllerSources
 *
 * @group Sound Banks.Modulators
 */
export type ModulatorControllerSource = (typeof ModulatorControllerSources)[keyof typeof ModulatorControllerSources];
/**
 * All SF2 {@link Modulator} curve types.
 *
 * @group Sound Banks.Modulators
 */
export declare const ModulatorCurveTypes: {
  /**
   * Linear ramp.
   */
  readonly linear: 0;
  /**
   * Logarithmic ramp. Using this ramp with decibels results in exactly squared volume increase in linear gain.
   */
  readonly concave: 1;
  /**
   * Exponential ramp, the inverse of concave.
   */
  readonly convex: 2;
  /**
   * First half is 0, second half is 1.
   */
  readonly switch: 3;
  /**
   * A curve stored in the bank (SFe only), see {@link CustomCurve}.
   */
  readonly custom: 4;
};
/**
 * @inheritDoc ModulatorCurveTypes
 *
 * @group Sound Banks.Modulators
 */
export type ModulatorCurveType = (typeof ModulatorCurveTypes)[keyof typeof ModulatorCurveTypes];
/**
 * The additional operation to perform when computing a {@link Modulator} value.
 *
 * @group Sound Banks.Modulators
 */
export declare const ModulatorTransformTypes: {
  /**
   * No operation.
   */
  readonly linear: 0;
  /**
   * Absolute value of the computed result. Rarely used.
   */
  readonly absolute: 2;
};
/**
 * @inheritDoc ModulatorTransformTypes
 *
 * @group Sound Banks.Modulators
 */
export type ModulatorTransformType = (typeof ModulatorTransformTypes)[keyof typeof ModulatorTransformTypes];
/**
 * A modulator source curve: how the source's minimum value approaches its maximum value.
 * The four SF2 curves are built in, {@link CustomCurve} is a curve stored in an SFe bank.
 *
 * @group Sound Banks.Modulators
 */
export declare abstract class ModulatorCurve {
  /**
   * The curve type, as written in the source enum.
   */
  readonly type: ModulatorCurveType;
  protected constructor(type: ModulatorCurveType);
  /**
   * Checks if two curves give the same output.
   * @param other The curve to compare against.
   */
  isIdentical(other: ModulatorCurve): boolean;
  toString(): string;
  /**
   * Computes the tables. The built-in curves call this at the end of their constructor,
   * so it never runs while rendering. Custom curves have no tables.
   */
  protected buildTables(): void;
  /**
   * Computes the output of the curve.
   * @param value the source value, 0 to 1, already reversed for the negative direction
   * @param isBipolar if the output is bipolar
   * @returns the output, 0 to 1, or -1 to 1 when bipolar
   */
  protected abstract evaluate(value: number, isBipolar: boolean): number;
}
/**
 * All MIDI 1.0 defined status bytes
 *
 * > **Tip**
 * >
 * > Consider reading the [supported MIDI messages](../../docs/extra/midi-implementation.md#supported-midi-messages) for more information.
 *
 * @group MIDI.Protocol
 */
export declare const MIDIMessageTypes: {
  readonly noteOff: 128;
  readonly noteOn: 144;
  readonly polyPressure: 160;
  readonly controllerChange: 176;
  readonly programChange: 192;
  readonly channelPressure: 208;
  readonly pitchWheel: 224;
  readonly systemExclusive: 240;
  readonly timecode: 241;
  readonly songPosition: 242;
  readonly songSelect: 243;
  readonly tuneRequest: 246;
  /**
   * SMF SysEx escape or continuation event.
   * The data holds the raw bytes that follow the length.
   * https://foldoc.org/pub/misc/midi_file_spec
   */
  readonly systemExclusiveEscape: 247;
  readonly clock: 248;
  readonly start: 250;
  readonly continue: 251;
  readonly stop: 252;
  readonly activeSensing: 254;
  readonly reset: 255;
  readonly sequenceNumber: 0;
  readonly text: 1;
  readonly copyright: 2;
  readonly trackName: 3;
  readonly instrumentName: 4;
  readonly lyric: 5;
  readonly marker: 6;
  readonly cuePoint: 7;
  readonly programName: 8;
  readonly midiChannelPrefix: 32;
  readonly midiPort: 33;
  readonly endOfTrack: 47;
  readonly setTempo: 81;
  readonly smpteOffset: 84;
  readonly timeSignature: 88;
  readonly keySignature: 89;
  readonly sequenceSpecific: 127;
};
/**
 * @inheritDoc MIDIMessageTypes
 *
 * @group MIDI.Protocol
 */
type MIDIMessageType = (typeof MIDIMessageTypes)[keyof typeof MIDIMessageTypes];
/**
 * All MIDI 1.0 controller numbers.
 *
 * > **Tip**
 * >
 * > Consider reading the [default supported controllers](../../docs/extra/midi-implementation.md#default-supported-controllers) for more information.
 *
 * @group MIDI.Protocol
 */
export declare const MIDIControllers: {
  readonly bankSelect: 0;
  readonly modulationWheel: 1;
  readonly breathController: 2;
  readonly undefinedCC3: 3;
  readonly footController: 4;
  readonly portamentoTime: 5;
  readonly dataEntryMSB: 6;
  readonly mainVolume: 7;
  readonly balance: 8;
  readonly undefinedCC9: 9;
  readonly pan: 10;
  readonly expression: 11;
  readonly effectControl1: 12;
  readonly effectControl2: 13;
  readonly undefinedCC14: 14;
  readonly undefinedCC15: 15;
  readonly generalPurposeController1: 16;
  readonly generalPurposeController2: 17;
  readonly generalPurposeController3: 18;
  readonly generalPurposeController4: 19;
  readonly undefinedCC20: 20;
  readonly undefinedCC21: 21;
  readonly undefinedCC22: 22;
  readonly undefinedCC23: 23;
  readonly undefinedCC24: 24;
  readonly undefinedCC25: 25;
  readonly undefinedCC26: 26;
  readonly undefinedCC27: 27;
  readonly undefinedCC28: 28;
  readonly undefinedCC29: 29;
  readonly undefinedCC30: 30;
  readonly undefinedCC31: 31;
  readonly bankSelectLSB: 32;
  readonly modulationWheelLSB: 33;
  readonly breathControllerLSB: 34;
  readonly undefinedCC3LSB: 35;
  readonly footControllerLSB: 36;
  readonly portamentoTimeLSB: 37;
  readonly dataEntryLSB: 38;
  readonly mainVolumeLSB: 39;
  readonly balanceLSB: 40;
  readonly undefinedCC9LSB: 41;
  readonly panLSB: 42;
  readonly expressionLSB: 43;
  readonly effectControl1LSB: 44;
  readonly effectControl2LSB: 45;
  readonly undefinedCC14LSB: 46;
  readonly undefinedCC15LSB: 47;
  readonly generalPurposeController1LSB: 48;
  readonly generalPurposeController2LSB: 49;
  readonly generalPurposeController3LSB: 50;
  readonly generalPurposeController4LSB: 51;
  readonly undefinedCC20LSB: 52;
  readonly undefinedCC21LSB: 53;
  readonly undefinedCC22LSB: 54;
  readonly undefinedCC23LSB: 55;
  readonly undefinedCC24LSB: 56;
  readonly undefinedCC25LSB: 57;
  readonly undefinedCC26LSB: 58;
  readonly undefinedCC27LSB: 59;
  readonly undefinedCC28LSB: 60;
  readonly undefinedCC29LSB: 61;
  readonly undefinedCC30LSB: 62;
  readonly undefinedCC31LSB: 63;
  readonly sustainPedal: 64;
  readonly portamentoOnOff: 65;
  readonly sostenutoPedal: 66;
  readonly softPedal: 67;
  readonly legatoFootswitch: 68;
  readonly hold2Pedal: 69;
  readonly soundVariation: 70;
  readonly filterResonance: 71;
  readonly releaseTime: 72;
  readonly attackTime: 73;
  readonly brightness: 74;
  readonly decayTime: 75;
  readonly vibratoRate: 76;
  readonly vibratoDepth: 77;
  readonly vibratoDelay: 78;
  readonly soundController10: 79;
  readonly generalPurposeController5: 80;
  readonly generalPurposeController6: 81;
  readonly generalPurposeController7: 82;
  readonly generalPurposeController8: 83;
  readonly portamentoControl: 84;
  readonly undefinedCC85: 85;
  readonly undefinedCC86: 86;
  readonly undefinedCC87: 87;
  readonly undefinedCC88: 88;
  readonly undefinedCC89: 89;
  readonly undefinedCC90: 90;
  readonly reverbDepth: 91;
  readonly tremoloDepth: 92;
  readonly chorusDepth: 93;
  readonly variationDepth: 94;
  readonly phaserDepth: 95;
  readonly dataIncrement: 96;
  readonly dataDecrement: 97;
  readonly nonRegisteredParameterLSB: 98;
  readonly nonRegisteredParameterMSB: 99;
  readonly registeredParameterLSB: 100;
  readonly registeredParameterMSB: 101;
  readonly undefinedCC102: 102;
  readonly undefinedCC103: 103;
  readonly undefinedCC104: 104;
  readonly undefinedCC105: 105;
  readonly undefinedCC106: 106;
  readonly undefinedCC107: 107;
  readonly undefinedCC108: 108;
  readonly undefinedCC109: 109;
  readonly undefinedCC110: 110;
  readonly undefinedCC111: 111;
  readonly undefinedCC112: 112;
  readonly undefinedCC113: 113;
  readonly undefinedCC114: 114;
  readonly undefinedCC115: 115;
  readonly undefinedCC116: 116;
  readonly undefinedCC117: 117;
  readonly undefinedCC118: 118;
  readonly undefinedCC119: 119;
  readonly allSoundOff: 120;
  readonly resetAllControllers: 121;
  readonly localControlOnOff: 122;
  readonly allNotesOff: 123;
  readonly omniModeOff: 124;
  readonly omniModeOn: 125;
  readonly monoModeOn: 126;
  readonly polyModeOn: 127;
  /**
   * @deprecated Use {@link MIDIControllers.generalPurposeController1LSB} instead.
   */
  readonly undefinedCC16LSB: 48;
  /**
   * @deprecated Use {@link MIDIControllers.generalPurposeController2LSB} instead.
   */
  readonly undefinedCC17LSB: 49;
  /**
   * @deprecated Use {@link MIDIControllers.generalPurposeController3LSB} instead.
   */
  readonly undefinedCC18LSB: 50;
  /**
   * @deprecated Use {@link MIDIControllers.generalPurposeController4LSB} instead.
   */
  readonly undefinedCC19LSB: 51;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC102} instead.
   */
  readonly undefinedCC102LSB: 102;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC103} instead.
   */
  readonly undefinedCC103LSB: 103;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC104} instead.
   */
  readonly undefinedCC104LSB: 104;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC105} instead.
   */
  readonly undefinedCC105LSB: 105;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC106} instead.
   */
  readonly undefinedCC106LSB: 106;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC107} instead.
   */
  readonly undefinedCC107LSB: 107;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC108} instead.
   */
  readonly undefinedCC108LSB: 108;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC109} instead.
   */
  readonly undefinedCC109LSB: 109;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC110} instead.
   */
  readonly undefinedCC110LSB: 110;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC111} instead.
   */
  readonly undefinedCC111LSB: 111;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC112} instead.
   */
  readonly undefinedCC112LSB: 112;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC113} instead.
   */
  readonly undefinedCC113LSB: 113;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC114} instead.
   */
  readonly undefinedCC114LSB: 114;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC115} instead.
   */
  readonly undefinedCC115LSB: 115;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC116} instead.
   */
  readonly undefinedCC116LSB: 116;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC117} instead.
   */
  readonly undefinedCC117LSB: 117;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC118} instead.
   */
  readonly undefinedCC118LSB: 118;
  /**
   * @deprecated Use {@link MIDIControllers.undefinedCC119} instead.
   */
  readonly undefinedCC119LSB: 119;
};
/**
 * @inheritDoc MIDIControllers
 *
 * @group MIDI.Protocol
 */
type MIDIController = (typeof MIDIControllers)[keyof typeof MIDIControllers];
/**
 * General MIDI Registered Parameter Numbers.
 *
 * @group MIDI.Protocol
 */
export declare const RegisteredParameterTypes: {
  readonly pitchWheelRange: 0;
  readonly fineTuning: 1;
  readonly coarseTuning: 2;
  readonly modulationDepth: 5;
  readonly resetParameters: 16383;
};
/**
 * Roland GS/ Yamaha XG Non-Registered Parameter Numbers (MSB).
 *
 * Sources:
 * - https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf
 * - http://hummer.stanford.edu/sig/doc/classes/MidiOutput/rpn.html
 *
 * @group MIDI.Protocol
 */
export declare const NonRegisteredParameterTypesMSB: {
  readonly partParameter: 1;
  readonly drumPitch: 24;
  readonly drumPitchFine: 25;
  readonly drumLevel: 26;
  readonly drumPan: 28;
  readonly drumReverb: 29;
  readonly drumChorus: 30;
  readonly drumVariation: 31;
  readonly awe32: 127;
  readonly SF2: 120;
};
/**
 * Roland GS/ Yamaha XG Non-Registered Parameter Numbers (LSB).
 *
 * Sources:
 * - https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf
 * - http://hummer.stanford.edu/sig/doc/classes/MidiOutput/rpn.html
 *
 * @group MIDI.Protocol
 */
export declare const NonRegisteredParameterTypesLSB: {
  readonly vibratoRate: 8;
  readonly vibratoDepth: 9;
  readonly vibratoDelay: 10;
  readonly tvfCutoffFrequency: 32;
  readonly tvfResonance: 33;
  readonly envelopeAttackTime: 99;
  readonly envelopeDecayTime: 100;
  readonly envelopeReleaseTime: 102;
};
/**
 * Represents a single {@link Modulator} source.
 *
 * @group Sound Banks.Modulators
 */
export declare class ModulatorSource {
  /**
   * If this field is set to false, the controller should be mapped with a minimum value of 0 and a maximum value of 1. This is also
   * called Unipolar. Thus, it behaves similar to the Modulation Wheel controller of the MIDI specification.
   *
   * If this field is set to true, the controller should be mapped with a minimum value of -1 and a maximum value of 1. This is also
   * called Bipolar. Thus, it behaves similar to the Pitch Wheel controller of the MIDI specification.
   */
  isBipolar: boolean;
  /**
   * If this field is set true, the direction of the controller should be from the maximum value to the minimum value. So, for
   * example, if the controller source is Key Number, then a Key Number value of 0 corresponds to the maximum possible
   * controller output, and the Key Number value of 127 corresponds to the minimum possible controller output.
   */
  isNegative: boolean;
  /**
   * The index of the source.
   * It can point to one of the MIDI controllers or one of the predefined sources, depending on the 'isCC' flag.
   */
  index: ModulatorSourceIndex;
  /**
   * If this field is set to true, the MIDI Controller Palette is selected. The ‘index’ field value corresponds to one of the 128
   * MIDI Continuous Controller messages as defined in the MIDI specification.
   */
  isCC: boolean;
  private storedCurve;
  /**
   * Creates a new modulator source.
   * @param index The controller or MIDI CC number, see `isCC`.
   * @param curve How the minimum value approaches the maximum value: a curve type or a curve, such as a {@link CustomCurve}.
   * @param isCC If the index is a MIDI CC instead of a general controller.
   * @param isBipolar If the source is bipolar (-1 to 1) instead of unipolar (0 to 1).
   * @param isNegative If the direction of the source is flipped.
   */
  constructor(index?: ModulatorSourceIndex, curve?: ModulatorCurveType | ModulatorCurve, isCC?: boolean, isBipolar?: boolean, isNegative?: boolean);
  /**
   * The curve, which specifies how the minimum value approaches the maximum value.
   * A {@link CustomCurve} is SFe only. The direction reverses the source value (16384 - x) before the curve.
   *
   * > **Note**
   * >
   * > When the modulator belongs to a zone or the default modulators, setting a {@link CustomCurve} links it
   * > to that element, like a zone's sample. The curve should be in the sound bank's
   * > {@link BasicSoundBank.customCurves}.
   */
  get curve(): ModulatorCurve;
  set curve(curve: ModulatorCurve);
  /**
   * The curve type. Setting it selects that built-in curve.
   * A custom type without a {@link CustomCurve} outputs 0.
   */
  get curveType(): ModulatorCurveType;
  set curveType(type: ModulatorCurveType);
  private get sourceName();
  /**
   * Copies a modulator source, with the same curve.
   * A source belongs to one modulator, so use a copy to build another modulator from an existing one's source.
   *
   * > **Note**
   * >
   * > The custom curves of {@link SPESSASYNTH_DEFAULT_MODULATORS} are shared by every bank and can't be linked,
   * > so a copy of such a source gets a new copy of the curve. Add it to the sound bank's
   * > {@link BasicSoundBank.customCurves} like any other curve.
   *
   * @param source The source to copy from.
   * @returns the copied source.
   */
  static copyFrom(source: ModulatorSource): ModulatorSource;
  toString(): string;
  /**
   * Checks if the source is identical to another source, per SF2 definition.
   * @param source The source to compare against.
   */
  isIdentical(source: ModulatorSource): boolean;
  /**
   * Checks if the source is a given MIDI Controller.
   * @param controller The controller to check.
   */
  isController(controller: MIDIController): boolean;
}
/**
 * This class represents a single modulator (map from a source to a given synthesis parameter).
 *
 * > **Tip**
 * >
 * > Consider reading [Modulator Information](../../../docs/extra/modulator-information.md).
 *
 * @group Sound Banks.Modulators
 */
export declare class Modulator {
  /**
   * The destination generator for this modulator.
   * This is the target parameter that will be changed.
   */
  destination: GeneratorType;
  /**
   * The transform amount for this modulator.
   * This is the multiplier of the transformation.
   */
  transformAmount: number;
  /**
   * The transform type for this modulator.
   * Usually no operation is performed.
   */
  transformType: ModulatorTransformType;
  /**
   * The primary source of this modulator.
   */
  readonly primarySource: ModulatorSource;
  /**
   * The secondary source of this modulator.
   */
  readonly secondarySource: ModulatorSource;
  /**
   * Creates a new modulator.
   * @param primarySource An optional primary source.
   * @param secondarySource An optional secondary source.
   * @param destination An optional destination can be set here.
   * @param amount An optional amount.
   * @param transformType An optional transform type.
   */
  constructor(primarySource?: ModulatorSource, secondarySource?: ModulatorSource, destination?: GeneratorType, amount?: number, transformType?: ModulatorTransformType);
  private get destinationName();
  /**
   * Checks if the pair of modulators is identical (in SF2 terms)
   * @param mod1 Modulator 1 to compare.
   * @param mod2 Modulator 2 to compare.
   * @param checkAmount If the amount should be checked too. SF2 specification compares everything except amount.
   * @returns True if the two modulators are identical.
   */
  static isIdentical(mod1: Modulator, mod2: Modulator, checkAmount?: boolean): boolean;
  /**
   * Copies a modulator.
   * @param mod The modulator to copy.
   * @returns The copied modulator.
   */
  static copyFrom(mod: Modulator): Modulator;
  toString(): string;
}
/**
 * The default modulators of a new sound bank: the SFe default modulators (section 7.3 of the SFe specification).
 *
 * > **Warning**
 * >
 * > This list is for reading and comparing only. Its modulators are frozen and can't be added to a bank or a zone.
 * > A new bank already holds its own copies, and {@link BasicSoundBank.resetDefaultModulators} brings them back.
 * > A copy made with {@link Modulator.copyFrom} has its own copies of the custom curves,
 * > which have to be added to the sound bank with {@link BasicSoundBank.addCustomCurves}.
 *
 * @group Sound Banks.Modulators
 */
export declare const SPESSASYNTH_DEFAULT_MODULATORS: readonly Modulator[];
/**
 * Generator represents a single sound bank parameter.
 *
 * @group Sound Banks.Generators
 */
export declare class Generator {
  /**
   * The generator's SF2 type.
   */
  type: GeneratorType;
  /**
   * The generator's 16-bit value.
   */
  value: number;
  /**
   * Constructs a new generator
   * @param type generator type
   * @param value generator value
   * @param validate if the limits should be validated and clamped.
   */
  constructor(type: GeneratorType, value: number, validate?: boolean);
  toString(): string;
}
/**
 * Represents a single zone with parameters, modulators and a specified key and velocity range.
 *
 * @group Sound Banks.Zones
 */
export declare class BasicZone {
  /**
   * The zone's velocity range.
   * min -1 means that it is a default value.
   */
  velRange: GenericRange;
  /**
   * The zone's key range.
   * min -1 means that it is a default value.
   */
  keyRange: GenericRange;
  /**
   * The zone's generators.
   */
  generators: Generator[];
  private storedModulators;
  /**
   * The element the custom curves of this zone's modulators are linked to.
   * Unset for zones created without linking.
   */
  private curveUser?;
  /**
   * The zone's modulators. Use {@link addModulators}, {@link deleteModulator} and {@link setModulators}
   * to change them, so the custom curves they use stay linked.
   *
   * > **Note**
   * >
   * > A modulator object belongs to one zone (or to the default modulators) only.
   * > Adding it to another one throws, add a copy ({@link Modulator.copyFrom}) instead.
   *
   * > **Note**
   * >
   * > A bank loaded from SF2 or DLS has modulators that are not in the file:
   * > every CC 71 to resonance modulator gets a CC 71 to gain twin, and SF2 reverb and chorus send amounts
   * > are scaled. Writing SF2 or DLS undoes both. The written file may differ from the loaded one by a rounded value,
   * > see the SF2 round trip in the [SFe specification](https://spessasus.github.io/spessasynth_sfe/spec.html#91-conversion-to-soundfont-2).
   */
  get modulators(): readonly Modulator[];
  /**
   * True if this zone has a key range explicitly set.
   */
  get hasKeyRange(): boolean;
  /**
   * True if this zone has a velocity range explicitly set.
   */
  get hasVelRange(): boolean;
  /**
   * The current tuning in cents, taking in both coarse and fine generators.
   * Setting this value updates both generators accordingly.
   */
  get fineTuning(): number;
  /**
   * The current tuning in cents, taking in both coarse and fine generators.
   * Setting this value updates both generators accordingly.
   */
  set fineTuning(tuningCents: number);
  /**
   * Adds to a given generator, or its default value.
   * @param type The generator type.
   * @param value The value to add.
   * @param validate If the value should be clamped to allowed limits.
   */
  addToGenerator(type: GeneratorType, value: number, validate?: boolean): void;
  /**
   * Sets a generator to a given value, overwriting existing one if present.
   * @param type The generator type.
   * @param value The value to set. Set to `null` to remove this generator (set as "unset").
   * @param validate If the value should be clamped to allowed limits.
   */
  setGenerator(type: GeneratorType, value: number | null, validate?: boolean): void;
  /**
   * Adds modulators to the zone and links the custom curves they use.
   * @param modulators The modulators to add. A modulator can only be in one zone, add a copy to use it again.
   */
  addModulators(...modulators: Modulator[]): void;
  /**
   * Deletes a modulator from the zone and unlinks the custom curves it uses.
   * @param modulator The modulator to delete.
   * @returns True if the modulator was in this zone.
   */
  deleteModulator(modulator: Modulator): boolean;
  /**
   * Replaces all modulators of the zone.
   * @param modulators The new modulators.
   */
  setModulators(modulators: readonly Modulator[]): void;
  /**
   * Gets a generator value.
   * @param generatorType The generator type.
   * @param notFoundValue If the generator is not found, this value is returned.
   * A default value can be passed here, or `null` for example,
   * to check if the generator is set.
   * @returns The generator value or the provided fallback value.
   */
  getGenerator<K>(generatorType: GeneratorType, notFoundValue: number | K): number | K;
  /**
   * Copies the parameters from another zone.
   * @param zone The zone to copy from.
   */
  copyFrom(zone: BasicZone): void;
}
/**
 * Represents a single preset zone with an associated {@link BasicInstrument}.
 *
 * @group Sound Banks.Zones
 */
export declare class BasicPresetZone extends BasicLinkedZone<BasicPreset, BasicInstrument> {
  protected readonly childGenerator: 41;
  protected readonly childMSBGenerator: 90;
  /**
   * The preset this zone belongs to.
   */
  get parentPreset(): BasicPreset;
  /**
   * The instrument associated with this zone.
   */
  get instrument(): BasicInstrument;
  /**
   * Sets an instrument for this zone, unlinking the previous one from it.
   * @param instrument The instrument to set.
   */
  set instrument(instrument: BasicInstrument);
  protected getChildList(bank: BasicSoundBank): BasicInstrument[];
}
/**
 * SpessaSynth 4.0 brings the full bank LSB support in the API.
 *
 * The system now operates on _MIDI Patches_ - a way of selecting MIDI presets using 4 properties,
 * compatible with GM, GS, XG and GM2.
 * The existing MIDI files will continue to work as the preset selection system has been fine-tuned for various types of MIDI files.
 *
 * @group Sound Banks.MIDI Patch System
 */
export interface MIDIPatch {
  /**
   * The MIDI program number.
   */
  program: number;
  /**
   * Bank MSB (CC#0) of this patch.
   *
   * It is used for sound variation in GS, and for channel type in XG and GM2.
   * This means that with bank MSB of 127 for example, a channel in XG mode will turn into a drum channel.
   */
  bankMSB: number;
  /**
   * Bank LSB (CC#32) of this patch.
   *
   * This is mostly used in XG and GM2 for selecting variations of instruments, much like MSB in GS.
   *
   * > **Note**
   * >
   * > The SF2 format does not support writing the bank LSB number so the `wBank` is still interpreted as both and flattened when writing.
   */
  bankLSB: number;
  /**
   * If the preset is marked as GM/GS drum preset.
   *
   * This flag is exclusive to GM and GS systems. These don't use bank MSB as a drum flag.
   * GM has channel 9 hardcoded as drums, and GS has a system exclusive for setting them.
   * This allows XG and GS drums to coexist in a single sound bank and can be thought of as bank 128 in SF2.
   *
   * > **Warning**
   * >
   * > The `isGMGSDrum` flag being set does *not* necessarily mean that this patch is a drum patch!
   * > The {@link MIDIPatchFull} sent with the `presetListChange` event provides an additional property `isDrum` which correctly identifies drums across all MIDI systems.
   */
  isGMGSDrum: boolean;
}
/**
 * An extended version of {@link MIDIPatch} containing two new properties.
 * This object is sent with the `presetListChange` event of the synthesizer,
 * and it is what {@link BasicPreset} implements.
 *
 * @group Sound Banks.MIDI Patch System
 */
export interface MIDIPatchFull extends MIDIPatch {
  /**
   * The name of the patch.
   */
  name: string;
  /**
   * Indicates if this patch is a drum patch.
   * This is the recommended way of determining if this is a drum preset.
   *
   * If this value is true:
   * - If `isGMGSDrum` is true, then this is a GM/GS drum preset.
   * - If `isGMGSDrum` is false, then this is a GM2/XG drum preset.
   *
   * > **Tip**
   * >
   * > This is the recommended way of determining if this is a drum preset.
   */
  isDrum: boolean;
}
/**
 * A class containing useful functions for working with MIDI patches.
 *
 * @group Sound Banks.MIDI Patch System
 */
export declare class MIDIPatchTools {
  /**
   * Converts a given {@link MIDIPatch} to a string.
   * The format is:
   * - `DRUM:bankMSB:bankLSB:program` for `isGMGSDrum` set to `true`.
   * - `bankLSB:bankMSB:program` for `isGMGSDrum` set to `false`.
   * @param patch The patch to convert.
   */
  static toMIDIString(patch: MIDIPatch): string;
  /**
   * Gets {@link MIDIPatch} from a given string.
   * @param string The string in the {@link MIDIPatchTools.toMIDIString} format.
   */
  static fromMIDIString(string: string): MIDIPatch;
  /**
   * Converts a given {@link MIDIPatchFull} to string.
   * The format is:
   * - `<MIDIPatch string> D <name>` for `isDrum` set to `true`.
   * - `<MIDIPatch string> M <name>` for `isDrum` set to `false`.
   * @param patch The patch to convert.
   */
  static toFullMIDIString(patch: MIDIPatchFull): string;
  /**
   * Gets {@link MIDIPatchFull} from a given string.
   * @param string The string in the {@link MIDIPatchTools.toFullMIDIString} format.
   */
  static fromFullMIDIString(string: string): MIDIPatchFull;
  /**
   * Checks if two MIDI patches represent the same one.
   * @param patch1 The first patch.
   * @param patch2 The second patch.
   */
  static matches(patch1: MIDIPatch, patch2: MIDIPatch): boolean;
  /**
   * A comparison function for `.sort()` or `.toSorted()`,
   * ordering the patches in ascending order: by program, then bank MSB, then bank LSB, with GM/GS drums last.
   * @param a The first patch.
   * @param b The second patch.
   */
  static compare(a: MIDIPatch, b: MIDIPatch): number;
  /**
   * Checks if the given {@link MIDIPatchFull} is an XG/GM2 drum patch.
   * @param p The patch to check.
   */
  static isXGDrum(p: MIDIPatchFull): boolean;
  /**
   * A sophisticated patch selection system based on the MIDI Patch system.
   * This is the algorithm that the synthesizer uses for selecting presets.
   * @param patches The {@link MIDIPatchFull} array to select from.
   * @param patch The {@link MIDIPatch} to select.
   * @param system The MIDI system to select for.
   * @param channel10 If the request comes from channel 10 (of any group of 16 channels).
   * In XG, such a request with the bank MSB 126 that has no exact match falls back to drums instead of melodic presets,
   * as channel 10 cannot become melodic there.
   * @returns The selected patch.
   * @throws Error An error if the array is empty.
   */
  static selectPatch<T extends MIDIPatchFull>(patches: T[], patch: MIDIPatch, system: MIDISystem, channel10?: boolean): T;
  private static getAnyDrums;
}
/**
 * Represents a single preset.
 * This is what is used for MIDI playback.
 *
 * @group Sound Banks
 */
export declare class BasicPreset implements MIDIPatchFull {
  /**
   * The parent soundbank instance
   * Currently used for determining default modulators and XG status
   */
  readonly parentSoundBank: BasicSoundBank;
  /**
   * The preset's name.
   */
  name: string;
  program: number;
  bankMSB: number;
  bankLSB: number;
  isGMGSDrum: boolean;
  /**
   * The preset's zones.
   * These are limited to specific key/velocity ranges and contain associated instruments.
   */
  zones: BasicPresetZone[];
  /**
   * Preset's global zone.
   * Its parameters are overridden by the local zone parameters.
   */
  readonly globalZone: BasicZone;
  /**
   * Unused preset metadata, preserved.
   */
  library: number;
  /**
   * Unused preset metadata, preserved.
   */
  genre: number;
  /**
   * Unused preset metadata, preserved.
   */
  morphology: number;
  /**
   * Creates a new preset.
   * @param parentSoundBank The sound bank this preset belongs to.
   * @param globalZone The optional global zone to associate within the preset.
   */
  constructor(parentSoundBank: BasicSoundBank, globalZone?: BasicZone);
  /**
   * A boolean indicating if this preset is a drum preset.
   */
  get isDrum(): boolean;
  private static isInRange;
  private static addUniqueModulators;
  private static subtractRanges;
  /**
   * Unlinks everything from this preset.
   * This is what {@link BasicSoundBank.deletePreset} calls, the preset itself stays intact.
   * Use {@link restore} to undo it.
   */
  delete(): void;
  /**
   * Links the instruments and custom curves back to this preset, the inverse of {@link delete}.
   * Use it to restore a deleted preset, for example when undoing the deletion.
   * Add the preset back to the sound bank as well.
   */
  restore(): void;
  /**
   * Deletes a preset zone from this preset.
   * @param index The zone's index to delete.
   */
  deleteZone(index: number): void;
  /**
   * Creates a new preset zone and returns it.
   * @param instrument The instrument to associate with the zone.
   * @param link If the instrument should be linked to this preset.
   * Pass false for helper presets that are not part of a sound bank.
   * Such a zone never changes the instrument's use count or its `linkedTo` list.
   *
   * > **Warning**
   * >
   * > A preset with unlinked zones must not be added to a sound bank.
   */
  createZone(instrument: BasicInstrument, link?: boolean): BasicPresetZone;
  /**
   * Preloads (loads and caches synthesis data) for a given key range.
   * @param keyMin The lowest allowed MIDI note number.
   * @param keyMax The highest allowed MIDI note number.
   */
  preload(keyMin: number, keyMax: number): void;
  /**
   * Checks if the bank and program numbers are the same for the given preset as this one.
   * Shortened version of {@link MIDIPatchTools.matches}
   * @param preset The preset to check.
   */
  matches(preset: MIDIPatch): boolean;
  /**
   * Returns the voice synthesis data for this preset.
   *
   * > **Note**
   * >
   * > The `initialAttenuation` generator is in true centibels, the same unit as `gain`.
   * > The `E-mu` attenuation factor of `0.4` is applied when a SoundFont2 file is read and undone when one is written.
   *
   * @param midiNote The MIDI note number.
   * @param velocity The MIDI velocity.
   * @returns The returned sound data.
   */
  getVoiceParameters(midiNote: number, velocity: number): VoiceParameters[];
  /**
   * Alias for {@link MIDIPatchTools.toMIDIString}
   */
  toMIDIString(): string;
  /**
   * Alias for {@link MIDIPatchTools.toFullMIDIString}
   */
  toString(): string;
  /**
   * Combines preset into an instrument, flattening the preset zones into instrument zones.
   * This is a really complex function that attempts to work around the DLS limitations of only having the instrument layer.
   *
   * > **Tip**
   * >
   * > Consider reading about [the DLS conversion problem](../../../docs/extra/dls-conversion-problem.md).
   *
   * @returns The instrument containing the flattened zones. If flattening was successful, it should sound exactly the same as this preset.
   */
  toFlattenedInstrument(): BasicInstrument;
}
/**
 * An element whose modulators can use a {@link CustomCurve}: an instrument, a preset,
 * or a sound bank (its default modulators).
 *
 * @group Sound Banks.Modulators
 */
type CustomCurveUser = BasicInstrument | BasicPreset | BasicSoundBank;
/**
 * A single point of a {@link CustomCurve}.
 *
 * @group Sound Banks.Modulators
 */
interface CustomCurvePoint {
  /**
   * The source value, 0 to 16,384, after the center-max mapping of SFe 4.0, section 7.2.
   * A 7-bit value `v` up to 64 is at `v * 128`, above it at `round(8192 + 8192 * (v - 64) / 63)`, so 127 is 16,384.
   * A 14-bit value `w` up to 8192 is at `w`, above it at `round(8192 + 8192 * (w - 8192) / 8191)`.
   */
  x: number;
  /**
   * The output, 0 to 16,384. A unipolar source outputs `y / 16384`, a bipolar source `(y - 8192) / 8192`.
   */
  y: number;
}
/**
 * A modulator source curve stored in an SFe bank (curve type 4).
 * The value between two points is linearly interpolated.
 *
 * The first point should be at `x = 0` and the last at `x = 16384`. `x` never decreases, and two points at the same `x`
 * make a vertical step.
 *
 * > **Tip**
 * >
 * > Consider reading about [the SFe format.](../../../docs/extra/sfe-format.md)
 *
 * @group Sound Banks.Modulators
 */
export declare class CustomCurve extends ModulatorCurve {
  /**
   * The name of the curve, up to 40 characters are written.
   */
  name: string;
  /**
   * The elements that use this curve, one entry for each modulator source using it.
   * The default modulators of a sound bank are listed as the bank.
   *
   * > **Note**
   * >
   * > Duplicate entries are allowed since one element can use the same curve multiple times.
   */
  readonly linkedTo: CustomCurveUser[];
  private data;
  /**
   * Creates a new custom curve.
   * @param points The points, ordered by `x`. At least two and at most 65,535 are needed.
   * @param name The name of the curve.
   */
  constructor(points: readonly CustomCurvePoint[], name?: string);
  /**
   * The number of modulator sources using this curve.
   */
  get useCount(): number;
  /**
   * The curve points, ordered by `x`. They are frozen, use {@link setPoints} to change them.
   */
  get points(): readonly Readonly<CustomCurvePoint>[];
  /**
   * The number of points in the curve.
   * @privateRemarks
   * Unlike `points.length`, it does not build the points list.
   */
  get pointCount(): number;
  private static fromPacked;
  private static pack;
  private static finishPacked;
  /**
   * Replaces the points of the curve. Every modulator using this curve follows the change.
   * @param points The new points, ordered by `x`. At least two and at most 65,535 are needed.
   * @throws Error if the points are invalid. The curve is left unchanged then.
   */
  setPoints(points: readonly CustomCurvePoint[]): void;
  /**
   * Checks if two curves have the same points.
   * @param other The curve to compare against.
   */
  isIdentical(other: ModulatorCurve): boolean;
  toString(): string;
  protected evaluate(value: number, isBipolar: boolean): number;
}
/**
 * This module represents a single sound bank as a [SpessaSynth SFe](../../../docs/extra/sfe-format.md) bank.
 *
 * **Specifications:**
 *
 * - [SoundFont2 Specification](http://www.synthfont.com/sfspec24.pdf)
 * - [SoundFont3 Description](https://www.fluidsynth.org/wiki/SoundFont3Format)
 * - [DLS Level 2 Specification](https://midi.org/dls)
 * - [SpessaSynth SFe](../../../docs/extra/sfe-format.md)
 *
 * > **Important**
 * >
 * > Please use {@link SoundBankLoader.fromArrayBuffer} to load a sound bank file.
 *
 * @group Sound Banks
 */
export declare class BasicSoundBank {
  /**
   * A Promise object indicating if the decoder for compressed samples is ready.
   * Await it before loading SF2Pack files and before using compressed samples. One decoded earlier fails like any
   * sample that can't be decoded: it plays and is written as silence until it gets new data.
   * It only needs to be awaited once, globally. Then all banks can be loaded synchronously.
   */
  static ready: Promise<void>;
  /**
   * The custom modulator curves of the bank (SFe only), in the order they are written.
   * Like {@link samples}, every curve a modulator of this bank uses must be in this list.
   * A new bank holds the curves of its default modulators.
   */
  customCurves: CustomCurve[];
  /**
   * The metadata of this sound bank.
   */
  soundBankInfo: SoundBankInfoData;
  /**
   * An array of all presets in the bank, ordered by program and bank number, with GM/GS drum presets last.
   */
  presets: BasicPreset[];
  /**
   * An array of all samples in the bank.
   */
  samples: BasicSample[];
  /**
   * An array of all instruments in the bank.
   */
  instruments: BasicInstrument[];
  /**
   * See {@link type}. A reader sets it once it knows how the file is read.
   */
  protected bankType: "sf2" | "dls" | "sfe";
  private storedDefaultModulators;
  /**
   * The default modulators without the superseded identical ones, computed on first use.
   */
  private latestDefaultModulators?;
  /**
   * Creates an empty sound bank instance.
   * @param type The value to initialize the {@link BasicSoundBank.type} property with.
   * A new bank is an SFe bank unless told otherwise.
   * @param defaultModulators If the bank starts with its own copy of {@link SPESSASYNTH_DEFAULT_MODULATORS}
   * and their custom curves. A bank without them has no default modulators until some are assigned.
   */
  constructor(type?: "sf2" | "sfe" | "dls", defaultModulators?: boolean);
  /**
   * The type of the sound bank that was loaded.
   * Either `sf2` for SoundFont2/SoundFont3 or `dls` for DownLoadable Sounds or `sfe` for SF-Enhanced.
   *
   * > **Note**
   * >
   * > SF3 or SFOGG files are parsed as `sf2` files, but with compressed samples.
   * > The type is still `sf2`.
   * > A bank of the SFE Team's format (SFE with an uppercase "E") is read as SF2, and its type is `sf2` too.
   */
  get type(): "sf2" | "dls" | "sfe";
  /**
   * Sound bank's default modulators.
   *
   * > **Tip**
   * >
   * > Consider reading [default modulators](../../../docs/extra/modulator-information.md#default-modulators).
   *
   * > **Warning**
   * >
   * > The envelope time modulators (CC 72, 73 and 75) use custom curves, which only SFe can store.
   * > If this list is changed and the bank is written as plain SF2, they are left out of the written list,
   * > and added back when it is loaded unless the list has another CC 72, 73 or 75 modulator.
   *
   * > **Note**
   * >
   * > Assign a new list to change it, so the custom curves it uses stay linked.
   * > A modulator can only be in one list or zone, assign copies to reuse them.
   *
   * > **Note**
   * >
   * > A bank loaded from SF2 or DLS has modulators here that are not in the file,
   * > see {@link BasicZone.modulators}.
   */
  get defaultModulators(): readonly Modulator[];
  set defaultModulators(modulators: readonly Modulator[]);
  private _isXGBank;
  /**
   * Checks for XG drum sets and considers if this sound bank is XG.
   */
  get isXGBank(): boolean;
  /**
   * Merges sound banks with the given order.
   *
   * > **Note**
   * >
   * > The `soundBankInfo` and the default modulators are taken from the first sound bank.
   * > The input sound banks are not modified, but the merged bank shares
   * > the preset, instrument and sample objects with them.
   *
   * @param soundBanks The sound banks to merge. The first is used as a base, and the rest are
   * added on top.
   */
  static mergeSoundBanks(...soundBanks: BasicSoundBank[]): BasicSoundBank;
  /**
   * Copies a given sound bank, cloning all presets, instruments and samples.
   * The sample data is shared with the original, not copied.
   * Elements sharing a name are all copied, the repeats get a free name like `Piano-1`.
   * @param bank The sound bank to copy.
   */
  static copyFrom(bank: BasicSoundBank): BasicSoundBank;
  /**
   * Creates a simple SF2 file with a single saw wave preset.
   * Useful for testing synthesizer's functionality without providing a file.
   * @returns The binary representation of the SF2 file.
   */
  static getSampleSoundBankFile(): ArrayBuffer;
  /**
   * Replaces the default modulators with new copies of {@link SPESSASYNTH_DEFAULT_MODULATORS}
   * and adds the custom curves they use. The curves that only the old list used are removed.
   */
  resetDefaultModulators(): void;
  /**
   * Adds complete presets along with their associated instruments and samples into this sound bank.
   * @param presets The presets to add.
   */
  addCompletePresets(presets: BasicPreset[]): void;
  /**
   * Adds {@link CustomCurve}s to this sound bank. Curves already in the bank are skipped.
   *
   * > **Tip**
   * >
   * > Use {@link addCustomCurveList} for long lists. Spreading hundreds of thousands of curves
   * > into this call exceeds the call stack and crashes!
   *
   * @param curves The curves to add.
   */
  addCustomCurves(...curves: CustomCurve[]): void;
  /**
   * Adds a list of {@link CustomCurve}s to this sound bank. Curves already in the bank are skipped.
   * @param curves The curves to add.
   */
  addCustomCurveList(curves: readonly CustomCurve[]): void;
  /**
   * Deletes a given custom curve from the sound bank.
   * @param curve The curve to delete.
   * @throws Error if a modulator still uses the curve.
   */
  deleteCustomCurve(curve: CustomCurve): void;
  /**
   * Writes out a DLS Level 2 sound bank. This may not be 100% accurate.
   * 8-bit samples stay 8-bit, all others are written as 16-bit. Samples that can't be decoded or have no data become silence.
   *
   * > **Note**
   * >
   * > Consider reading about [the DLS conversion problem](../../../docs/extra/dls-conversion-problem.md).
   *
   * > **Warning**
   * >
   * > This method is memory and CPU intensive with large sound banks.
   *
   * @param options Options for writing the file.
   * @returns The binary representation of the file.
   */
  writeDLS(options?: Partial<SoundBankWriteOptions>): ArrayBuffer;
  /**
   * Writes the sound bank as a SoundFont 2.04 file, as described in [SFe 4.0, section 9.1](../../../docs/extra/sfe-format.md).
   * Every sample is written as 16-bit, compressed ones are decoded. Samples that can't be decoded or have no data become
   * silence.
   * Use {@link writeSF3} to keep compressed samples.
   *
   * > **Warning**
   * >
   * > This method is memory and CPU intensive with large sound banks.
   *
   * @param writeOptions Options for writing the file.
   * @returns The binary representation of the file.
   */
  writeSF2(writeOptions?: Partial<SoundFont2WriteOptions>): ArrayBuffer;
  /**
   * Writes the sound bank as a SoundFont 3 file, as described by FluidSynth's
   * [SoundFont 3 format](https://www.fluidsynth.org/wiki/SoundFont3Format).
   * Compressed samples are written unchanged, whatever their format, since another program may be able to play them.
   * The other samples are written as 16-bit, before the compressed ones. Everything else is written like in {@link writeSF2}.
   *
   * > **Tip**
   * >
   * > This method does not compress anything. To compress the samples first,
   * > see [Converting Between Formats](../../../docs/extra/converting-between-formats.md).
   *
   * @param writeOptions Options for writing the file.
   * @returns The binary representation of the file.
   */
  writeSF3(writeOptions?: Partial<SoundFont2WriteOptions>): ArrayBuffer;
  /**
   * Counts what the sound bank would lose if written with {@link writeSF2} and read back:
   * the SFe generators, modulators, custom curves, sample formats, samples that can't be decoded or have no data,
   * alternating loops and bank LSBs. What the SF2 reader recreates on its own is not counted, so an unchanged SF2 bank has no losses.
   * The one exception is an SF2 file that already has a `sampleModes` outside 0 to 3: 4 plays as an alternating loop
   * and is written as a forward loop, any other value is written as 0, and both are counted.
   *
   * Information texts longer than SoundFont 2 allows (255 bytes, 65535 for the comment and subject together)
   * are cut and not counted.
   * @returns The losses. All zeros means {@link writeSF2} keeps everything else.
   */
  getSF2Losses(): SF2Losses;
  /**
   * Writes the sound bank as an [SpessaSynth SFe](../../../docs/extra/sfe-format.md) file.
   * This enables features such as bank LSB and RIFF64.
   * Note that spessasynth is currently the only software that can read these files.
   * @param writeOptions Options for writing the file.
   * @returns The binary representation of the file.
   */
  writeSFe(writeOptions?: Partial<SFeWriteOptions>): ArrayBuffer;
  /**
   * Writes the sound bank as an SF2 or SF3 file.
   */
  private writeSoundFont;
  /**
   * Adds {@link BasicPreset}s to this sound bank.
   *
   * > **Tip**
   * >
   * > Use {@link addPresetList} for long lists. Spreading hundreds of thousands of presets
   * > into this call exceeds the call stack and crashes!
   *
   * @param presets The presets to add.
   */
  addPresets(...presets: BasicPreset[]): void;
  /**
   * Adds a list of {@link BasicPreset}s to this sound bank.
   * @param presets The presets to add.
   */
  addPresetList(presets: readonly BasicPreset[]): void;
  /**
   * Adds {@link BasicInstrument}s to this sound bank.
   *
   * > **Tip**
   * >
   * > Use {@link addInstrumentList} for long lists. Spreading hundreds of thousands of instruments
   * > into this call exceeds the call stack and crashes!
   *
   * @param instruments The instruments to add.
   */
  addInstruments(...instruments: BasicInstrument[]): void;
  /**
   * Adds a list of {@link BasicInstrument}s to this sound bank.
   * @param instruments The instruments to add.
   */
  addInstrumentList(instruments: readonly BasicInstrument[]): void;
  /**
   * Adds {@link BasicSample}s to this sound bank.
   *
   * > **Tip**
   * >
   * > Use {@link addSampleList} for long lists. Spreading hundreds of thousands of samples
   * > into this call exceeds the call stack and crashes!
   *
   * @param samples The samples to add.
   */
  addSamples(...samples: BasicSample[]): void;
  /**
   * Adds a list of {@link BasicSample}s to this sound bank.
   * @param samples The samples to add.
   */
  addSampleList(samples: readonly BasicSample[]): void;
  /**
   * Clones a sample into this bank, together with its stereo partner.
   *
   * > **Important**
   * >
   * > By default, if a sample with the same name already exists in the sound bank,
   * > it is returned instead and the new sample is not copied.
   * > Use the options or a {@link SoundBankCloner} to change that.
   *
   * @param sample The sample to copy.
   * @param options Options for cloning.
   * @returns The copied sample.
   */
  cloneSample(sample: BasicSample, options?: Partial<SoundBankCloneOptions>): BasicSample;
  /**
   * Recursively clones an instrument into this sound bank, as well as its samples.
   *
   * > **Important**
   * >
   * > By default, if an instrument with the same name already exists in the sound bank,
   * > it is returned instead and the new instrument is not copied.
   * > Use the options or a {@link SoundBankCloner} to change that.
   *
   * @param instrument The instrument to copy.
   * @param options Options for cloning.
   * @returns The copied instrument.
   */
  cloneInstrument(instrument: BasicInstrument, options?: Partial<SoundBankCloneOptions>): BasicInstrument;
  /**
   * Recursively clones a preset into this sound bank, as well as its instruments and samples.
   *
   * > **Important**
   * >
   * > By default, if a preset with the same name already exists in the sound bank,
   * > it is returned instead and the new preset is not copied.
   * > Use the options or a {@link SoundBankCloner} to change that.
   *
   * @param preset The preset to copy.
   * @param options Options for cloning.
   * @returns The copied preset.
   */
  clonePreset(preset: BasicPreset, options?: Partial<SoundBankCloneOptions>): BasicPreset;
  /**
   * Updates internal values. Call after updating the preset list.
   * @param sort If the presets should be sorted. Set it to `false` to keep a custom order,
   * only the internal values (like {@link isXGBank}) are then recomputed.
   */
  flush(sort?: boolean): void;
  /**
   * Trims the sound bank _in-place_ to only contain samples in a given MIDI file.
   *
   * Absent presets will be removed from the sound bank,
   * and samples that don't get activated in the remaining presets will be removed as well.
   *
   * > **Note**
   * >
   * > This exact type is returned from {@link BasicMIDI.getUsedProgramsAndKeys}.
   * > Consider reading the page for more explanation about the parameter.
   *
   * @param presetData A `Map`: `BasicPreset` -> `Map<MIDI note, Set<velocity>>`.
   * Absent presets will be removed from the sound bank,
   * and samples that don't get activated in the remaining presets will be removed as well.
   */
  trim<T extends MIDIPatchFull>(presetData: PresetsWithKeyCombinations<T>): void;
  /**
   * Removes all {@link BasicSample}s and {@link BasicInstrument}s not used by any {@link BasicPreset},
   * and all {@link customCurves} no modulator uses.
   */
  removeUnusedElements(): void;
  /**
   * Deletes a given instrument from the sound bank.
   * @param instrument The instrument to delete.
   */
  deleteInstrument(instrument: BasicInstrument): void;
  /**
   * Deletes a given preset from the sound bank.
   * @param preset The preset to delete.
   */
  deletePreset(preset: BasicPreset): void;
  /**
   * Deletes a given sample from the sound bank.
   * @param sample The sample to delete.
   */
  deleteSample(sample: BasicSample): void;
  /**
   * Returns the matching {@link BasicPreset} instance.
   * This uses the {@link MIDIPatchTools.selectPatch} algorithm for selecting the optimal preset.
   * @param patch The patch to select.
   * @param system The MIDI system to select for. If you're unsure, pick `gs`.
   * @returns The selected preset.
   */
  getPreset(patch: MIDIPatch, system: MIDISystem): BasicPreset;
  /**
   * Deletes everything irreversibly.
   */
  destroySoundBank(): void;
  protected addElements<T>(list: T[], elements: readonly T[]): void;
  protected parsingError(error: string): never;
  /**
   * Parses the bank after loading is done
   * @protected
   */
  protected parseInternal(): void;
  protected printInfo(): void;
}
/**
 * An element that zones can link to, a {@link BasicInstrument} or a {@link BasicSample}.
 *
 * @group Sound Banks.Zones
 */
interface LinkableZoneChild<P> {
  /**
   * The element's name.
   */
  name: string;
}
/**
 * A zone that belongs to a parent and uses a child: a preset zone with its instrument,
 * or an instrument zone with its sample.
 * It keeps the child linked to the parent while the zone uses it.
 *
 * @group Sound Banks.Zones
 */
export declare abstract class BasicLinkedZone<P, C extends LinkableZoneChild<P>> extends BasicZone {
  /**
   * The element this zone belongs to.
   */
  protected readonly parent: P;
  /**
   * The element this zone uses.
   */
  protected child: C;
  /**
   * The generator that stores the child's index when writing.
   */
  protected abstract readonly childGenerator: GeneratorType;
  /**
   * The generator that stores the top 16 bits of the child's index, when it is above 65535 (SFe 4.0, section 7.1.1).
   */
  protected abstract readonly childMSBGenerator: GeneratorType;
  /**
   * If this zone counts as a use of its child.
   * Zones created without linking never change the child's links.
   */
  private readonly linked;
  /**
   * Creates a new zone and links the child to the parent.
   * @param parent The element this zone belongs to.
   * @param child The element this zone uses.
   * @param link If the child should be linked to the parent.
   */
  protected constructor(parent: P, child: C, link: boolean);
  /**
   * Links the child to the parent, unless this zone was created without linking.
   * Use it to put a zone back after {@link unlinkChild}, for example when undoing a zone deletion.
   */
  linkChild(): void;
  /**
   * Unlinks the child from the parent, unless this zone was created without linking.
   */
  unlinkChild(): void;
  /**
   * Replaces the child, moving the link from the previous one to the new one.
   * @param child The new child.
   */
  protected setChild(child: C): void;
  /**
   * The bank's list that the child's index is written from.
   * @param bank The bank being written.
   */
  protected abstract getChildList(bank: BasicSoundBank): C[];
}
/**
 * Represents a single instrument zone with an associated {@link BasicSample}.
 *
 * @group Sound Banks.Zones
 */
export declare class BasicInstrumentZone extends BasicLinkedZone<BasicInstrument, BasicSample> {
  protected readonly childGenerator: 53;
  protected readonly childMSBGenerator: 91;
  /**
   * The instrument this zone belongs to.
   */
  get parentInstrument(): BasicInstrument;
  /**
   * The sample associated with this zone.
   */
  get sample(): BasicSample;
  /**
   * Sets a sample for this zone, unlinking the previous one from it.
   * @param sample The sample to set.
   */
  set sample(sample: BasicSample);
  protected getChildList(bank: BasicSoundBank): BasicSample[];
}
/**
 * This class represents a single instrument, a layer below the BasicPreset.
 *
 * > **Note**
 * >
 * > Despite the name, this isn't what the MIDI selects. BasicPreset is the actual "instrument".
 *
 * @group Sound Banks
 */
export declare class BasicInstrument {
  /**
   * The name of this instrument.
   */
  name: string;
  /**
   * The instrument's local zones.
   * These are limited to specific key/velocity ranges and contain associated samples.
   */
  zones: BasicInstrumentZone[];
  /**
   * Instrument's global zone.
   * Its parameters are overridden by the local zone parameters.
   */
  readonly globalZone: BasicZone;
  /**
   * Instrument's linked presets (the presets that use it).
   *
   * > **Note**
   * >
   * > Duplicate entries are allowed since one preset can use the same instrument multiple times.
   */
  readonly linkedTo: BasicPreset[];
  /**
   * Creates a new empty instrument.
   */
  constructor();
  /**
   * How many presets is this instrument used by.
   */
  get useCount(): number;
  /**
   * Creates a new instrument zone, adds it to this instrument and returns it.
   * @param sample The sample to associate with the zone.
   * @param link If the sample should be linked to this instrument.
   * Pass false for helper instruments that are not part of a sound bank.
   * Such a zone never changes the sample's use count or its `linkedTo` list.
   *
   * > **Warning**
   * >
   * > An instrument with unlinked zones must not be added to a sound bank!
   */
  createZone(sample: BasicSample, link?: boolean): BasicInstrumentZone;
  /**
   * Unlinks everything from this instrument.
   * This is what {@link BasicSoundBank.deleteInstrument} calls, the instrument itself stays intact.
   * Use {@link restore} to undo it.
   * @throws Error if the instrument is still used by a preset.
   */
  delete(): void;
  /**
   * Links the samples and custom curves back to this instrument, the inverse of {@link delete}.
   * Use it to restore a deleted instrument, for example when undoing the deletion.
   * Add the instrument back to the sound bank as well.
   */
  restore(): void;
  /**
   * Deletes a given instrument zone if it has no uses.
   * @param index The index of the zone to delete.
   * @param force Force deletes the zone instead of the safe deletion.
   * @returns True if the zone has been deleted, false otherwise.
   */
  deleteZone(index: number, force?: boolean): boolean;
  /**
   * Globalizes the instrument *in-place.*
   * This means trying to move as many generators and modulators
   * to the global zone as possible to reduce clutter and the count of parameters.
   *
   * If fully successful, this should have no effect on the audio produced.
   */
  globalize(): void;
}
/**
 * A basic sample represents a single audio sample with associated parameters.
 *
 * Its data is either raw data, as a file stores it, or new audio.
 * [Sample Data](../../../docs/extra/sample-data.md) explains the states of a sample, the formats of raw data,
 * which of them play, and what each writer does with them.
 *
 * @group Sound Banks.Samples
 */
export declare class BasicSample {
  /**
   * The sample's name.
   */
  name: string;
  /**
   * The sample rate of the sample, in Hertz.
   */
  sampleRate: number;
  /**
   * The MIDI note number of the recorded pitch for this sample.
   */
  originalKey: number;
  /**
   * The pitch correction to apply in cents. It can be negative.
   */
  pitchCorrection: number;
  /**
   * The other linked sample of the stereo pair. `undefined` if the sample has no link.
   */
  linkedSample?: BasicSample;
  /**
   * The type of the sample, as defined per SF2 specification:
   *
   * > The value in sfSampleType is an enumeration with eight defined values: monoSample = 1, rightSample = 2, leftSample = 4,
   * > linkedSample = 8, RomMonoSample = 32769, RomRightSample = 32770, RomLeftSample = 32772, and
   * > RomLinkedSample = 32776. It can be seen that this is encoded such that bit 15 of the 16 bit value is set if the sample is in
   * > ROM, and reset if it is included in the SoundFont compatible bank. The four LS bits of the word are then exclusively set
   * > indicating mono, left, right, or linked.
   *
   * > **Warning**
   * >
   * > Do not change this value directly. Use {@link BasicSample.setSampleType},
   * > {@link BasicSample.setLinkedSample} or {@link BasicSample.unlinkSample} instead.
   */
  sampleType: SampleType;
  /**
   * The sample's loop start index, _inclusive_.
   * In sample data points, relative to the start of the sample.
   *
   * Minimum allowed value is 0.
   */
  loopStart: number;
  /**
   * The sample's loop end index, _exclusive_.
   * In sample data points, relative to the start of the sample.
   *
   * Maximum allowed value is the sample data length.
   */
  loopEnd: number;
  /**
   * Sample's linked instruments (the instruments that use it).
   *
   * > **Note**
   * >
   * > Duplicate entries are allowed since one instrument can use the same sample multiple times.
   */
  linkedTo: BasicInstrument[];
  /**
   * The data as the file stores it. Undefined for new audio data.
   */
  protected rawData?: SampleRawData;
  /**
   * The new audio data, or the decoded raw data.
   */
  protected audioData?: Float32Array;
  /**
   * The length in sample points.
   */
  protected length: number;
  /**
   * If the sample plays as silence, because its raw data failed to decode or it has no data.
   * The failure is logged once and isn't tried again until the sample gets new data.
   */
  protected decodeFailed: boolean;
  /**
   * Creates a new `BasicSample`.
   *
   * > **Tip**
   * >
   * > For an easier to use constructor, consider using {@link EmptySample} instead.
   *
   * @param sampleName The sample's name.
   * @param sampleRate The sample's rate in Hz.
   * @param originalKey The sample's pitch as a MIDI note number.
   * @param pitchCorrection The sample's pitch correction in cents.
   * @param sampleType The sample's type, one of the {@link SampleTypes}.
   * @param loopStart The sample's loop start relative to the sample start in sample points.
   * @param loopEnd The sample's loop end relative to the sample start in sample points. Exclusive.
   */
  constructor(sampleName: string, sampleRate: number, originalKey: number, pitchCorrection: number, sampleType: SampleType, loopStart: number, loopEnd: number);
  /**
   * Indicates if the sample holds any data.
   * A sample loaded with `sampleData: false` or released with {@link BasicSample.releaseData} does not.
   */
  get hasData(): boolean;
  /**
   * The sample's length in sample points. Samples without data keep the length they had.
   *
   * It is set together with the data, see {@link BasicSample.setRawData} and {@link BasicSample.setAudioData}.
   */
  get sampleLength(): number;
  /**
   * If the sample is linked to another sample.
   */
  get isLinked(): boolean;
  /**
   * How many instruments is this sample used by.
   */
  get useCount(): number;
  /**
   * If the decoded float data is currently held in memory.
   * Check it before {@link getAudioData} to know if the call has to decode,
   * then use {@link releaseDecoded} to drop the copy again.
   */
  get isDecoded(): boolean;
  /**
   * Gets the data as the file stores it, without decoding or copying it.
   * Don't change the returned array, since core reads what a file holds only once.
   * Give {@link setRawData} a new array instead.
   * @returns The raw data, or undefined if the sample has new audio data or no data at all.
   */
  getRawData(): SampleRawData | undefined;
  /**
   * Replaces the sample's data with 16-bit sample points, which SoundFont 2 files store unchanged.
   * The sample becomes as long as the points. The sample rate and loop points are not changed.
   * @param points The sample points.
   */
  setRawData(points: Int16Array): void;
  /**
   * Replaces the sample's data with a whole file, which is written back unchanged to files that allow it.
   * The sample rate and loop points are not changed.
   *
   * > **Tip**
   * >
   * > To save new audio in a given format, such as 24-bit, pass a WAV file:
   * >
   * > ```ts
   * > const wav = AudioFiles.writeWAV([audioData], sampleRate, { format: "s24le", normalizeAudio: false });
   * > sample.setRawData(new Uint8Array(wav), audioData.length);
   * > sample.sampleRate = sampleRate;
   * > ```
   * >
   * > To compress a sample, pass the encoded audio. If the encoder resamples, set the new length, rate and loop points:
   * >
   * > ```ts
   * > sample.setRawData(await encodeVorbis(sample.getAudioData(), sample.sampleRate), sample.sampleLength);
   * > ```
   *
   * > **Warning**
   * >
   * > For an SFe file, data that wasn't read from a file has to be a WAV file in a format that SFe 4.0 (section 6.3)
   * > lists, or an Ogg Vorbis stream. `writeSFe` writes the data as it is and doesn't check this.
   *
   * @param file The file, see {@link SampleRawData}. Core reads what it holds only once,
   * so it must not change after this. Give new data in a new array.
   * @param sampleLength The length in sample points. It is used as given: audio beyond it is cut when decoding,
   * and missing points become 0. SFe 4.0 (section 6.3) doesn't allow a length longer than the stream holds.
   */
  setRawData(file: Uint8Array, sampleLength: number): void;
  /**
   * Drops all the sample's data. The parameters and {@link BasicSample.sampleLength} stay.
   * Until the sample gets new data, reading its audio data throws an error, and it plays and is written as silence.
   */
  releaseData(): void;
  /**
   * Drops the decoded float data if the sample can decode it again from its raw data.
   * New audio data (set with {@link BasicSample.setAudioData}) is kept.
   * @returns True if the decoded data was dropped.
   */
  releaseDecoded(): boolean;
  /**
   * Resamples the audio data _in-place_ to a given sample rate.
   * A sample with a rate of 0 is left as it is, and so is one that plays as silence
   * because its data can't be decoded or it has none.
   * @param newSampleRate The new sample rate, in hertz.
   * @throws Error if the new sample rate is not above 0.
   */
  resampleData(newSampleRate: number): void;
  /**
   * Sets the sample type and unlinks if needed.
   * @param type The type to set it to.
   */
  setSampleType(type: SampleType): void;
  /**
   * Unlinks the sample from its stereo link if it has any.
   */
  unlinkSample(): void;
  /**
   * Links a stereo sample.
   * @param sample The sample to link to.
   * @param type Either left, right or linked. The linked sample will be set appropriately as well.
   */
  setLinkedSample(sample: BasicSample, type: SampleType): void;
  /**
   * Gets the audio data of this sample, decoding the raw data if needed.
   *
   * > **Important**
   * >
   * > The returned array is the sample's own data, not a copy, and clones of the sample share it.
   * > Copy it before changing it or before passing it to code that may transfer it to a worker.
   *
   * @returns The audio data as 32-bit floats, exactly {@link sampleLength} points long.
   * @throws Error if the sample has no data, or if its data can't be decoded (SFe 4.0, section 6.3), even with a length of 0.
   * The failure is remembered until the sample gets new data. Compressed data can't be decoded
   * before {@link BasicSoundBank.ready} resolves.
   */
  getAudioData(): Float32Array;
  /**
   * Replaces the sample's data with new audio. SFe files store it as 32-bit floats, others as 16-bit.
   * @param audioData The new audio data.
   * @param sampleRate The new sample rate, in Hertz.
   */
  setAudioData(audioData: Float32Array, sampleRate: number): void;
}
/**
 * A simplified class for creating {@link BasicSample}.
 *
 * @group Sound Banks.Samples
 */
export declare class EmptySample extends BasicSample {
  constructor();
}
/**
 * Represents a channel in an SF2-compatible synthesizer.
 * Its data is used for computing  {@link Modulator}s.
 *
 * @group Sound Banks.Modulators
 */
export interface SF2Channel {
  /**
   * All MIDI controller values for modulation.
   */
  midiControllers: Int16Array;
  /**
   * Poly Pressures for all 128 notes.
   */
  polyPressures: Uint8Array;
  /**
   * Other MIDI parameters.
   */
  midiParameters: {
    /**
     * Channel Pressure.
     */
    pressure: number;
    /**
     * 0-16,383
     */
    pitchWheel: number;
    /**
     * Semitones, can be a floating point number.
     */
    pitchWheelRange: number;
    /**
     * The modulation depth range (RPN 5) in cents.
     */
    modulationDepth: number;
  };
}
/**
 * Represents an SF2 version number.
 *
 * @group Sound Banks.Info
 */
export interface SF2VersionTag {
  /**
   * The major revision number of the sound bank.
   */
  major: number;
  /**
   * The minor revision number of this sound bank.
   */
  minor: number;
}
/**
 * RIFF Four Character Codes found in all sound bank formats.
 *
 * @group Utilities.FourCC
 */
export type GenericBankInfoFourCC = "INAM" | "ICRD" | "IENG" | "IPRD" | "ICOP" | "ICMT" | "ISFT";
/**
 * RIFF Four Character Codes found in SF2 INFO chunk.
 *
 * @group Utilities.FourCC
 */
export type SF2InfoFourCC = GenericBankInfoFourCC | "ifil" | "isng" | "irom" | "iver" | "DMOD" | "LIST" | "CURV" | "XMOD";
/**
 * RIFF Four Character Codes found in the SF2 structure.
 *
 * @group Utilities.FourCC
 */
export type SF2ChunkFourCC = "pdta" | "xdta" | "sdta" | "smpl" | "sm24" | "phdr" | "pbag" | "pmod" | "pgen" | "inst" | "ibag" | "imod" | "igen" | "shdr";
/**
 * RIFF Four Character Codes found in the DLS INFO chunk.
 *
 * @group Utilities.FourCC
 */
export type DLSInfoFourCC = GenericBankInfoFourCC | "ISBJ";
/**
 * RIFF Four Character Codes found in the DLS structure.
 *
 * @group Utilities.FourCC
 */
export type DLSChunkFourCC = WAVFourCC | "DLS " | "dlid" | "cdl " | "ptbl" | "vers" | "colh" | "wvpl" | "wsmp" | "data" | "lart" | "lar2" | "art2" | "art1" | "lrgn" | "rgnh" | "wlnk" | "lins" | "ins " | "insh" | "rgn " | "rgn2" | "pgal";
/**
 * Metadata object representing information associated with a {@link BasicSoundBank}.
 *
 * @group Sound Banks.Info
 */
export interface SoundBankInfoData {
  /**
   * The sound bank's name.
   */
  name: string;
  /**
   * The version of the file the sound bank was loaded from.
   */
  version: SF2VersionTag;
  /**
   * The creation date of this sound bank. Undefined if it's not known.
   *
   * > **Note**
   * >
   * > If you have a valid date in your sound bank, and it still fails to parse, please open an issue!
   */
  creationDate?: Date;
  /**
   * The target sound engine of this sound bank.
   */
  soundEngine: string;
  /**
   * The engineer (creator) of the sound bank.
   */
  engineer?: string;
  /**
   * The product information associated with the sound bank.
   */
  product?: string;
  /**
   * The copyright information associated with the sound bank.
   */
  copyright?: string;
  /**
   * The comment for this sound bank, usually the description.
   */
  comment?: string;
  /**
   * Name of the last software used to edit the file.
   */
  software?: string;
  /**
   * The subject of the file. This only appears in DLS files.
   */
  subject?: string;
  /**
   * ROM information. SF2 only and will usually not be present.
   */
  romInfo?: string;
  /**
   * ROM version information. SF2 only and will usually not be present.
   */
  romVersion?: SF2VersionTag;
}
/**
 * Parameters for rendering a single voice in the SoundFont2 format.
 *
 * @group Sound Banks.Zones
 */
export interface VoiceParameters {
  /**
   * The summed generators.
   */
  generators: Int16Array;
  /**
   * The summed modulators.
   */
  modulators: Modulator[];
  /**
   * The sample used for this voice.
   */
  sample: BasicSample;
}
/**
 * An index of the modulator source.
 * Either an SF2 modulator source or a MIDI controller.
 *
 * @group Sound Banks.Modulators
 */
export type ModulatorSourceIndex = ModulatorControllerSource | MIDIController;
/**
 * A function to track progress during writing.
 * @param progress Estimated progress, from 0 to 1.
 *
 * @group Sound Banks.Writing
 */
export type ProgressFunction = (progress: number) => unknown;
/**
 * Options for writing a sound bank file.
 *
 * @group Sound Banks.Writing
 */
export interface SoundBankWriteOptions {
  /**
   * The `ISFT` field to set when writing. If unset, `SpessaSynth` is written.
   * This field indicates the last software that was used to edit this sound bank.
   */
  software: string;
  /**
   * A function to allow showing progress of long operations. It can be undefined.
   */
  progressFunction?: ProgressFunction;
}
/**
 * Options for writing a SoundFont2/3 file.
 *
 * @group Sound Banks.Writing
 */
export interface SoundFont2WriteOptions extends SoundBankWriteOptions {
  /**
   * If the DMOD chunk should be written. SFe 4.0, section 9.1 requires it when the list differs from the defaults,
   * so turning it off writes a file that does not follow SFe 4.0, section 9.1 and loses the bank's default modulators.
   *
   * > **Note**
   * >
   * > The chunk will only be written if the modulators differ from the SpessaSynth defaults.
   *
   * > **Warning**
   * >
   * > A plain SF2 file can't store custom curves, so default modulators that use one are left out of the chunk.
   * > The SpessaSynth envelope time modulators (CC 72, 73 and 75) use custom curves. They are added back on load
   * > when the chunk has no CC 72, 73 or 75 modulator, so a bank that removed them should keep one with amount 0.
   * > Other custom curve modulators are lost. Write the bank as SFe to keep them.
   */
  writeDefaultModulators: boolean;
  /**
   * If the XDTA chunk should be written to allow virtually infinite parameters. Recommended.
   *
   * > **Note**
   * >
   * > The chunk will only be written if needed.
   * > Without it, names are cut to 20 characters, and a bank whose indices don't fit 16 bits can't be written.
   */
  writeExtendedLimits: boolean;
}
/**
 * What changes in a sound bank when it is written as a plain SF2 file and read back.
 * All zeros mean the bank comes back the same.
 *
 * @group Sound Banks.Writing
 */
export interface SF2Losses {
  /**
   * The generators above 60 (SFe only, dropped) and the `sampleModes` values outside 0 to 4 (written as 0) in the zones.
   */
  generators: number;
  /**
   * The zones with an alternating loop (`sampleModes` 4). They are written as a forward loop (1).
   */
  alternatingLoops: number;
  /**
   * The zone modulators with an SFe destination, a custom curve or an unknown source type, the ones that use the
   * Modulation Depth Range in a way SF2 cannot store, and the mod wheel vibratos whose amount reads back differently.
   */
  modulators: number;
  /**
   * The default modulators with an SFe destination, a custom curve or an unknown source type, the ones that use the
   * Modulation Depth Range in a way SF2 cannot store, and the mod wheel vibratos whose amount reads back differently.
   */
  defaultModulators: number;
  /**
   * The custom curves that would not come back: the ones of lost modulators and the unused ones.
   * SF2 stores no curves, only the curves of the restored default modulators return.
   */
  customCurves: number;
  /**
   * The modulators the SF2 reader would add that the bank does not have:
   * removed envelope time or variation send modulators come back on load.
   */
  addedModulators: number;
  /**
   * The reverb and chorus send modulators whose amount would read back differently.
   * SF2 stores a fifth of the amount as a whole number and the reader multiplies it by 5 again, stopping at 1000.
   * So 502 reads back as 500, and 1500 reads back as 1000.
   */
  sendAmounts: number;
  /**
   * The presets whose bank numbers would read back differently. SF2 stores one bank number per preset.
   */
  bankNumbers: number;
  /**
   * The samples stored as mono WAV files with more than 16 bits (24 and 32-bit integers, 32 and 64-bit floats),
   * which SF2 stores as 16-bit.
   */
  sampleFormats: number;
  /**
   * The samples that SF2 stores as silence, because their data can't be decoded, they have no data,
   * or their rate is 0, which SF2 doesn't allow.
   * Finding them decodes all raw data that isn't 16-bit already, which takes a while for a large compressed bank.
   */
  silentSamples: number;
}
/**
 * Options for writing an SFe 4 file.
 *
 * @group Sound Banks.Writing
 */
export interface SFeWriteOptions extends SoundBankWriteOptions {
  /**
   * If the RIFS (64-bit RIFF chunks) should be used.
   * Increases maximum size from 4GB to effectively infinite.
   * Only needed for banks over 4 GB, defaults to false.
   */
  rf64: boolean;
}
/**
 * A simple range interface.
 *
 * @group Sound Banks.Zones
 */
export interface GenericRange {
  /**
   * The minimum value.
   */
  min: number;
  /**
   * The maximum value.
   */
  max: number;
}
/**
 * - Key - the preset.
 * - Value - A Map:
 *   - Key: The MIDI note number.
 *   - Value: A set of all velocities this key was pressed with.
 *
 * @group Sound Banks
 */
export type PresetsWithKeyCombinations<T extends MIDIPatchFull> = Map<T, Map<number, Set<number>>>;
/**
 * One of the General MIDI systems.
 *
 * > **Tip**
 * >
 * > Consider reading the [MIDI Implementation](../../docs/extra/midi-implementation.md)
 * to learn more about these systems.
 *
 * @group MIDI.Protocol
 */
export type MIDISystem = "gm" | "gm2" | "gs" | "xg";
/**
 * The data of a sample as a file stores it.
 * - `Int16Array` - 16-bit sample points, as in SF2 files.
 * - `Uint8Array` - a whole file. Mono WAV files in one of the formats of {@link WaveFormat} and mono Ogg Vorbis
 * streams play, anything else is silent. {@link AudioFiles.getFormat} tells which one it is.
 *
 * @group Sound Banks.Samples
 */
export type SampleRawData = Int16Array | Uint8Array;
/**
 * Options for loading a sound bank with {@link SoundBankLoader.fromArrayBuffer}.
 *
 * @group Sound Banks
 */
export interface SoundBankLoadOptions {
  /**
   * If the sample data should be loaded.
   * When false, the samples keep all their parameters and their length, but hold no data, so writers store them as silence.
   * Presets, instruments and samples come out in the same order as with a full load.
   * Use {@link BasicSample.setRawData} to give a sample its data later.
   *
   * > **Note**
   * >
   * > SF2Pack banks are still decoded fully during loading. The data is dropped afterward.
   */
  sampleData: boolean;
  /**
   * If the sample data should be copied out of the file buffer.
   * When false, the samples are views into the given buffer, which saves memory and time during loading,
   * but keeps the whole buffer alive as long as any of the samples are.
   *
   * > **Note**
   * >
   * > DLS files always copy their data.
   */
  copySampleData: boolean;
}
/**
 * Options for cloning elements into a sound bank with {@link SoundBankCloner}.
 *
 * @group Sound Banks
 */
export interface SoundBankCloneOptions {
  /**
   * If the cloned element itself is reused when an element with the same name exists in the bank.
   * When false, it is always copied, under a free name (`Name-1`, `Name-2` and so on).
   */
  reuseByName: boolean;
  /**
   * How the instruments, samples and custom curves used by a cloned element are reused instead of copied.
   * - `name` - reuse the first element in the bank with the same name. A curve also needs the same points.
   * - `identity` - reuse the element itself if it is already in the bank.
   *   Use it to duplicate elements within one bank, as names often repeat in real banks.
   * - `none` - always copy them, under a free name if needed.
   *
   * A stereo partner of a copied sample is always copied with it.
   */
  reuseChildren: "name" | "identity" | "none";
  /**
   * If the new elements are added to the bank.
   * When false, they are only listed in {@link SoundBankCloner.created}.
   */
  addToBank: boolean;
}
/**
 * The available interpolation types of the synthesizer.
 * Interpolation defines how sample points between the sample data are calculated.
 * This has high cost on performance but can improve the quality.
 *
 * @group Synthesizer.Options
 */
export declare const InterpolationTypes: {
  /**
   * Linear interpolation. Fast with acceptable quality.
   */
  readonly linear: 0;
  /**
   * Nearest neighbor, essentially no interpolation.
   * Fastest, but lowest quality.
   * It may be desirable in some cases to make the sound "crispier".
   */
  readonly nearestNeighbor: 1;
  /**
   * Cubic Hermite interpolation. Good quality with little artifacting. (Default)
   *
   * Recommended for most use-cases.
   */
  readonly hermite: 2;
  /**
   * 32-point windowed sinc interpolation.
   *
   * Very high quality with almost no aliasing or harmonic distortion,
   * usable in real time, but at a significantly higher CPU cost.
   */
  readonly sinc32: 3;
  /**
   * 128-point windowed sinc interpolation with antialiasing.
   *
   * The best quality, but extremely high cpu cost.
   *
   * > **Warning**
   * >
   * > This is very slow (especially for pitched up samples) and is meant for offline rendering, not real time playback.
   */
  readonly sinc128: 4;
};
/**
 * @inheritDoc InterpolationTypes
 *
 * @group Synthesizer.Options
 */
export type InterpolationType = (typeof InterpolationTypes)[keyof typeof InterpolationTypes];
/**
 * The special EFX control sources of a {@link GSInsertionBlock} (EFX CONTROL SOURCE 1/2).
 * Values `1-95` select the control change with that number, other values are off.
 *
 * @group Synthesizer.GS Effects
 */
export declare const GSInsertionControlSources: {
  /**
   * No control.
   */
  readonly off: 0;
  /**
   * Channel aftertouch (channel pressure).
   */
  readonly channelPressure: 112;
  /**
   * Pitch bend.
   */
  readonly pitchBend: 113;
};
/**
 * @inheritDoc GSInsertionControlSources
 *
 * @group Synthesizer.GS Effects
 */
export type GSInsertionControlSource = (typeof GSInsertionControlSources)[keyof typeof GSInsertionControlSources];
/**
 * Channel System Parameters are API-only parameters
 * that affect a single MIDI channel.
 *
 * Parameters that also appear at
 * the global level can be overridden at the channel level.
 *
 * They are System Parameters, meaning that they can only be changed via the API,
 * and not via MIDI messages.
 *
 * {@link DEFAULT_CHANNEL_SYSTEM_PARAMETERS} is provided with the library,
 * containing the defaults.
 *
 * Examples:
 *
 * - `presetLock`
 * - `isMuted`
 *
 * @group Synthesizer.Parameters
 */
interface ChannelSystemParameter {
  /**
   * If the preset is locked, preventing any program changes from being sent.
   */
  presetLock: boolean;
  /**
   * If the channel should not produce any sound
   * and ignore incoming Note On messages.
   */
  isMuted: boolean;
  /**
   * The gain for the channel.
   * From 0 to any number. 1 is 100% volume.
   */
  gain: number;
  /**
   * The panning of the channel.
   * -1 (left) to 1 (right). 0 is center.
   */
  pan: number;
  /**
   * The channel key shift in semitones.
   * Drum channels DO NOT ignore this value.
   *
   * > **Tip**
   * >
   * > Avoid setting this for drum channels as it may break the drum key mapping.
   */
  keyShift: number;
  /**
   * The channel tuning in cents.
   * Drum channels DO NOT ignore this value.
   *
   * > **Tip**
   * >
   * > While the range of this parameter is unlimited, it is recommended to keep it in the range of -100 to 100 cents.
   * > The values above that should be applied to {@link ChannelSystemParameter.keyShift} instead.
   * > For example, if the target value is 156, the recommended approach is:
   * >
   * > - `keyShift` = 1
   * > - `fineTune` = 56
   * >   Note that this approach shouldn't be taken for drum channels, as key shift will break them.
   */
  fineTune: number;
  /**
   * The interpolation type used for sample playback.
   * Interpolation defines how sample points between the sample data are calculated.
   * This has high cost on performance but can improve the quality.
   *
   *
   * Overrides the global parameter if set.
   */
  interpolationType: InterpolationType | null;
  /**
   * If the channel should prevent changing the part parameters via NRPN (MSB 0x01).
   * Drum, AWE32 and SF2 NRPNs are not affected.
   * The vibrato NRPNs are only locked when they control the custom vibrato.
   *
   * Overrides the global parameter if set.
   */
  nrpnParamLock: boolean | null;
  /**
   * Indicates whether the channel is in monophonic retrigger mode.
   * This emulates the behavior of Microsoft GS Wavetable Synth,
   * where a new note will kill the previous one on the same key if it is still playing.
   *
   * Overrides the global parameter if set.
   */
  monophonicRetrigger: boolean | null;
}
/**
 * Default values for {@link ChannelSystemParameter}s.
 *
 * @group Synthesizer.Parameters
 */
export declare const DEFAULT_CHANNEL_SYSTEM_PARAMETERS: ChannelSystemParameter;
/**
 * Parameters shared between all GS system effects.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSSystemEffectParameter {
  /**
   * 0-127
   * This parameter sets the amount of the effect sent to the effect output.
   */
  level: number;
  /**
   * 0-7
   * A low-pass filter can be applied to the sound coming into the effect to cut the high
   * frequency range. Higher values will cut more of the high frequencies, resulting in a
   * more mellow effect sound.
   */
  preLowpass: number;
}
/**
 * The base of every effect interface of {@link SpessaSynthProcessor}.
 *
 * @group Synthesizer
 */
export interface SynthesizerEffect<Snapshot> {
  /**
   * Clears the internal buffers and resets the effect to a default state.
   */
  reset(): void;
  /**
   * Gets a snapshot of this effect.
   */
  getSnapshot(): Snapshot;
  /**
   * Restores this effect from a snapshot.
   * @param snapshot The snapshot to restore.
   */
  applySnapshot(snapshot: Snapshot): void;
}
/**
 * GS-compatible reverb parameters.
 *
 * Also see {@link GSReverbProcessor} to see how to implement a custom GS-compatible reverb processor.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSReverbParameter extends GSSystemEffectParameter {
  /**
   * `0-8`
   *
   * This parameter selects the type of reverb. 0–5 are reverb effects, and 6 and 7 are delay
   * effects. 8 is a SpessaSynth extension, the pre v4.4.11 GS Reverb.
   *
   * > **Note**
   * >
   * > If character is not available, it should default to the first one.
   */
  character: number;
  /**
   * `0-127`
   *
   * This parameter sets the time over which the reverberation will continue.
   * Higher values result in longer reverberation.
   */
  time: number;
  /**
   * `0-127`
   *
   * This parameter is used when the Reverb Character is set to 6 or 7, or the Reverb Type
   * is set to Delay or Panning Delay (Rev Character 6, 7). It sets the way in which delays
   * repeat. Higher values result in more delay repeats.
   */
  delayFeedback: number;
  /**
   * `0 - 127 (ms)`
   *
   * This parameter sets the delay time until the reverberant sound is heard.
   * Higher values result in a longer pre-delay time, simulating a larger reverberant space.
   */
  preDelayTime: number;
}
/**
 * Reverb is an effect that adds reverberation to a sound, as you would hear in a concert
 * hall.
 *
 * This is a Roland GS-compatible reverb interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `gm` `gm2` or `gs`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom reverb processor.
 * A custom reverb processor must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via GS/GM2 system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.79, 235-236) for more information.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSReverbProcessor extends GSReverbParameter, SynthesizerEffect<GSReverbParameter> {
  /**
   * Process the effect and **adds** it to the output.
   * @param input The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * GS-compatible chorus parameters.
 *
 * Also see {@link GSChorusProcessor} to see how to implement a custom GS-compatible chorus processor.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSChorusParameter extends GSSystemEffectParameter {
  /**
   * `0-127`
   *
   * This parameter sets the level at which the chorus sound is re-input (fed back) into the
   * chorus. By using feedback, a denser chorus sound can be created.
   * Higher values result in a greater feedback level.
   */
  feedback: number;
  /**
   * `0-127`
   *
   * This parameter sets the delay time of the chorus effect.
   */
  delay: number;
  /**
   * `0-127`
   *
   * This parameter sets the speed (frequency) at which the chorus sound is modulated.
   * Higher values result in faster modulation.
   */
  rate: number;
  /**
   * `0-127`
   *
   * This parameter sets the depth at which the chorus sound is modulated.
   * Higher values result in deeper modulation.
   */
  depth: number;
  /**
   * `0-127`
   *
   * This parameter sets the amount of chorus sound that will be sent to the reverb.
   * Higher values result in more sound being sent.
   */
  sendLevelToReverb: number;
  /**
   * `0-127`
   *
   * This parameter sets the amount of chorus sound that will be sent to the delay.
   * Higher values result in more sound being sent.
   */
  sendLevelToDelay: number;
}
/**
 * Chorus broadens the spatial image of the sound, adding depth and richness.
 *
 * This is a Roland GS-compatible chorus interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `gm` `gm2` or `gs`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom chorus processor.
 * A custom chorus processor must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via GS/GM2 system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.79, 235-236) for more information.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSChorusProcessor extends GSChorusParameter, SynthesizerEffect<GSChorusParameter> {
  /**
   * Process the effect and **adds** it to the output.
   * @param input The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param outputReverb The mono input for reverb. It always starts at index 0.
   * @param outputDelay The mono input for delay. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, outputDelay: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * GS-compatible delay parameters.
 *
 * Also see {@link GSDelayProcessor} to see how to implement a custom GS-compatible delay processor.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSDelayParameter extends GSSystemEffectParameter {
  /**
   * 1-115
   * 0.1ms-340ms-1000ms
   * The delay effect has three delay times; center, left and
   * right (when listening in stereo). Delay Time Center sets the delay time of the delay
   * located at the center.
   * Refer to SC-8850 Owner's Manual p. 236 for the exact mapping of the values.
   */
  timeCenter: number;
  /**
   * 1-120
   * 4% - 500%
   * This parameter sets the delay time of the delay located at the left as a percentage of
   * the Delay Time Center (up to a max. of 1.0 s).
   * The resolution is 100/24(%).
   */
  timeRatioLeft: number;
  /**
   * 1-120
   * 4%-500%
   * This parameter sets the delay time of the delay located at the right as a percentage of
   * the Delay Time Center (up to a max. of 1.0 s).
   * The resolution is 100/24(%).
   */
  timeRatioRight: number;
  /**
   * 0-127
   * This parameter sets the volume of the central delay. Higher values result in a louder
   * center delay.
   */
  levelCenter: number;
  /**
   * 0-127
   * This parameter sets the volume of the left delay. Higher values result in a louder left
   * delay.
   */
  levelLeft: number;
  /**
   * 0-127
   * This parameter sets the volume of the right delay. Higher values result in a louder
   * right delay.
   */
  levelRight: number;
  /**
   * 0-127
   * (-64)-63
   * This parameter affects the number of times the delay will repeat. With a value of 0,
   * the delay will not repeat. With higher values there will be more repeats.
   * With negative (-) values, the center delay will be fed back with inverted phase.
   * Negative values are effective with short delay times.
   */
  feedback: number;
  /**
   * 0-127
   * This parameter sets the amount of delay sound that is sent to the reverb.
   * Higher values result in more sound being sent.
   */
  sendLevelToReverb: number;
}
/**
 * Delay creates echoes. It is also possible to give depth and width to a sound by adding
 * a short delay to the original sound.
 *
 * This is a Roland GS-compatible delay interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `gm` `gm2` or `gs`.
 *
 * > **Note**
 * >
 * > Delay is disabled in XG mode.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom delay processor.
 * A custom delay processor must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via GS/GM2 system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.79, 235-236) for more information.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSDelayProcessor extends GSDelayParameter, SynthesizerEffect<GSDelayParameter> {
  /**
   * Process the effect and **adds** it to the output.
   * @param input The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param outputReverb The mono input for reverb. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * GS-compatible insertion effect (EFX) parameters.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSInsertionParameter {
  /**
   * `0-127`
   *
   * This parameter sets the amount of insertion sound that will be sent to the reverb.
   * Higher values result in more sound being sent.
   */
  sendLevelToReverb: number;
  /**
   * `0-127`
   *
   * This parameter sets the amount of insertion sound that will be sent to the chorus.
   * Higher values result in more sound being sent.
   */
  sendLevelToChorus: number;
  /**
   * `0-127`
   *
   * This parameter sets the amount of insertion sound that will be sent to the delay.
   * Higher values result in more sound being sent.
   */
  sendLevelToDelay: number;
  /**
   * EFX send EQ switch: routes the insertion output through the equalizer (see {@link GSEqualizerProcessor})
   * when on, or straight to the output when off.
   * Default is `true` (on).
   *
   * In the SysEx message, `0` is off and any other value is on.
   */
  sendEQSwitch: boolean;
  /**
   * `0-127`
   *
   * EFX control source 1: the controller that modulates the first controlled parameter of the type
   * (marked with `+` in the SC-8850 manual).
   * `1-95` selects a control change number, see {@link GSInsertionControlSources} for the others.
   * Only the parts with EFX assigned (see {@link ChannelMIDIParameter.efxAssign}) control it.
   */
  controlSource1: number;
  /**
   * `0-127`
   *
   * EFX control depth 1: how far control source 1 moves its parameter,
   * from `0` (-100%) through `64` (0%) to `127` (+100%) of the full parameter range.
   */
  controlDepth1: number;
  /**
   * `0-127`
   *
   * EFX control source 2: the controller that modulates the second controlled parameter of the type
   * (marked with `#` in the SC-8850 manual). See {@link controlSource1}.
   */
  controlSource2: number;
  /**
   * `0-127`
   *
   * EFX control depth 2, see {@link controlDepth1}.
   */
  controlDepth2: number;
}
/**
 * A snapshot of a {@link GSInsertionBlock}.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSInsertionBlockSnapshot extends GSInsertionParameter {
  /**
   * The EFX type of this block, stored as `MSB << 8 | LSB`.
   * For example `0x30`, `0x10` is `0x3010`.
   *
   * This is the requested type, even if the block does not support it.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.88, 237) for more information.
   */
  type: number;
  /**
   * The 20 EFX parameters (0-19). Their meaning depends on the effect type.
   *
   * Value `255` means the parameter has not been changed since the type was set, so it uses the type default.
   */
  params: Uint8Array;
  /**
   * The last controller values of the two EFX control sources (signed, pitch bend is centered at 0).
   */
  controlValues: number[];
}
/**
 * The Insertion effect (EFX) processes the parts (channels) that have EFX assigned
 * (see {@link ChannelMIDIParameter.efxAssign}) and is routed to the output,
 * through the equalizer unless {@link GSInsertionParameter.sendEQSwitch} is off.
 * It can additionally send its output to the reverb, chorus and delay.
 *
 * This is a Roland GS-compatible insertion interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `gm` `gm2` or `gs`,
 * but it is only enabled when an insertion parameter is set via a system exclusive message.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom insertion block.
 * A custom insertion block must implement this interface.
 * A {@link GSInsertionBlock.reset | reset} also resets the EFX control sources and depths, which a type change keeps.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via GS system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.88, 237) for more information.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSInsertionBlock extends GSInsertionParameter, SynthesizerEffect<GSInsertionBlockSnapshot> {
  /**
   * Sets the EFX type of the block.
   *
   * Type change resets the parameters, the send levels and the send EQ switch to their defaults.
   * The EFX control sources and depths are kept.
   * Behavior for unsupported types is up to the implementation.
   *
   * @param type The 16-bit type value to use, `MSB << 8 | LSB`.
   */
  setType(type: number): void;
  /**
   * Gets the current 16-bit type of the block.
   * @returns The 16-bit (`MSB << 8 | LSB`) type requested by the last {@link setType} call.
   */
  getType(): number;
  /**
   * Sets the given EFX parameter to the given value.
   * @param param The parameter number (0-based, 0-19).
   * @param value The 7-bit value.
   */
  setParameter(param: number, value: number): void;
  /**
   * Passes a controller value of a part with EFX assigned (see {@link ChannelMIDIParameter.efxAssign})
   * for the EFX control sources ({@link controlSource1}, {@link controlSource2}).
   * @param source The controller, encoded like the control sources:
   * `1-95` a control change number, or a value of {@link GSInsertionControlSources}.
   * @param value The controller value: 7-bit, or 14-bit for {@link GSInsertionControlSources.pitchBend}.
   */
  setControllerValue(source: number, value: number): void;
  /**
   * Process the effect and **adds** it to the output.
   * @param inputLeft The left input buffer to process. It always starts at index 0.
   * @param inputRight The right input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param outputReverb The mono input for reverb. It always starts at index 0.
   * @param outputChorus The mono input for chorus. It always starts at index 0.
   * @param outputDelay The mono input for delay. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, outputChorus: Float32Array, outputDelay: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * GS-compatible equalizer parameters.
 *
 * Also see {@link GSEqualizerProcessor} to see how to implement a custom GS-compatible equalizer processor.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSEqualizerParameter {
  /**
   * 0-1
   * 200 Hz, 400 Hz
   * This parameter sets the frequency of the low range shelf.
   */
  lowFrequency: number;
  /**
   * 52-76 (`0x34`-`0x4C`)
   * -12 dB - 0 dB - +12 dB
   * This parameter sets the amount of boost or cut for the low frequency range.
   * 64 is 0 dB, each step is 1 dB.
   */
  lowGain: number;
  /**
   * 0-1
   * 3 kHz, 6 kHz
   * This parameter sets the frequency of the high range shelf.
   */
  highFrequency: number;
  /**
   * 52-76 (`0x34`-`0x4C`)
   * -12 dB - 0 dB - +12 dB
   * This parameter sets the amount of boost or cut for the high frequency range.
   * 64 is 0 dB, each step is 1 dB.
   */
  highGain: number;
}
/**
 * The equalizer is a two-band (low and high) shelving equalizer which boosts or cuts specified frequency
 * ranges of the sound. An equalizer lets you
 * boost or cut specified frequency ranges of a sound to adjust the tone. For each range,
 * high and low, you can specify the frequency and the amount of boost or cut (gain).
 *
 * Only the parts with EQ enabled (see {@link ChannelMIDIParameter.eqEnabled}) pass through it,
 * and the insertion effect passes through it when {@link GSInsertionParameter.sendEQSwitch} is on.
 * The reverb, chorus and delay outputs do not.
 *
 * This is a Roland GS-compatible equalizer interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `gm` `gm2` or `gs`.
 *
 * > **Note**
 * >
 * > The equalizer is disabled in XG mode.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom equalizer processor.
 * A custom equalizer processor must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via GS system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf) (p.78, 86, 236) for more information.
 *
 * @group Synthesizer.GS Effects
 */
export interface GSEqualizerProcessor extends GSEqualizerParameter, SynthesizerEffect<GSEqualizerParameter> {
  /**
   * Process the effect and **adds** it to the output.
   * @param inputLeft The left input buffer to process. It always starts at index 0.
   * @param inputRight The right input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * A snapshot of a {@link XGEffectBlock}.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGEffectBlockSnapshot {
  /**
   * The type of the processor.
   * Per XG spec, BASIC EFFECT (LSB = 0) will be used if the exact match is missing.
   * If both are missing, fallback will be used.
   * The newly selected processor is reset to its type defaults,
   * mirroring the GS insertion behavior.
   */
  type: number;
  /**
   * The 16 parameter values for this effect block (14-bit wide params, 7-bit single-byte params).
   */
  params: Int16Array;
}
/**
 * This is the base for all Yamaha XG effect interfaces.
 *
 * It represents a single effect block.
 *
 * There are 4 effect block types in XG:
 * - Reverb
 * - Chorus
 * - Variation
 * - Insertion
 *
 * @group Synthesizer.XG Effects
 */
export interface XGEffectBlock<Snapshot extends XGEffectBlockSnapshot = XGEffectBlockSnapshot> extends SynthesizerEffect<Snapshot> {
  /**
   * Sets the type of the processor.
   * Per XG spec, BASIC EFFECT (LSB = 0) should be used if the exact match is missing.
   *
   * Type change should reset the parameters.
   * Fallback behavior (no BASIC EFFECT) is up to the implementation.
   *
   * @param type The 16-bit type value to use.
   */
  setType(type: number): void;
  /**
   * Gets the current 16-bit type of the processor.
   * @returns The 16-bit (`(MSB << 8) | LSB`) type of the processor used.
   */
  getType(): number;
  /**
   * Sets the given effect parameter to the given value.
   * @param param The parameter number (0-based).
   * @param value The value: 14-bit for two-byte params, 7-bit for single-byte params.
   */
  setParameter(param: number, value: number): void;
}
/**
 * Parameters for an XG system effect.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGSystemEffectParameter {
  /**
   * The return (level) of the effect.
   * 0 is silence (-Inf dB), 64 is normal (0 dB) and 127 is double the volume (+6 dB).
   */
  return: number;
  /**
   * The stereo panning of this effect.
   * 1 is hard left, 64 is center, 127 is hard right.
   */
  pan: number;
}
/**
 * A snapshot of a {@link XGSystemEffectBlock}.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGSystemEffectBlockSnapshot extends XGSystemEffectParameter, XGEffectBlockSnapshot {}
/**
 * This interface represents a single XG system effect block.
 *
 * System effects are global and have a send level for each channel, always adding wet output into them.
 *
 * There are 3 System Effects:
 * - Reverb {@link XGReverbBlock}
 * - Chorus {@link XGChorusBlock}
 * - Variation (in system mode) {@link XGVariationBlock}
 *
 * @group Synthesizer.XG Effects
 */
export interface XGSystemEffectBlock<Snapshot extends XGSystemEffectBlockSnapshot = XGSystemEffectBlockSnapshot> extends XGEffectBlock<Snapshot>, XGSystemEffectParameter {}
/**
 * Reverb is an effect that adds reverberation to a sound, as you would hear in a concert
 * hall.
 *
 * This is a Yamaha XG-compatible reverb interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `xg`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom reverb block.
 * A custom reverb block must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via XG system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [MU128 SOUND LIST & MIDI DATA](https://usa.yamaha.com/files/download/other_assets/1/318081/MU128E2.pdf) (p.40) for more information.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGReverbBlock extends XGSystemEffectBlock {
  /**
   * Process the effect and **adds** it to the output.
   * @param inputLeft The input buffer to process. It always starts at index 0.
   * @param inputRight The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * Parameters for the XG chorus effect.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGChorusParameter extends XGSystemEffectParameter {
  /**
   * The amount of chorus being sent to the reverb effect.
   *
   * 0 is none, 64 is 0 dB and 127 is +6 dB. The send follows the block's pan, so at the center each side gets -3 dB.
   */
  sendToReverb: number;
}
/**
 * A snapshot of a {@link XGChorusBlock}.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGChorusBlockSnapshot extends XGChorusParameter, XGSystemEffectBlockSnapshot {}
/**
 * Chorus broadens the spatial image of the sound, adding depth and richness.
 *
 * This is a Yamaha XG-compatible chorus interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `xg`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom chorus block.
 * A custom chorus block must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via XG system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [MU128 SOUND LIST & MIDI DATA](https://usa.yamaha.com/files/download/other_assets/1/318081/MU128E2.pdf) (p.40-41) for more information.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGChorusBlock extends XGSystemEffectBlock<XGChorusBlockSnapshot>, XGChorusParameter {
  /**
   * Process the effect and **adds** it to the output.
   * @param inputLeft The input buffer to process. It always starts at index 0.
   * @param inputRight The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param reverbLeft The left reverb send buffer. It always starts at index 0.
   * @param reverbRight The right reverb send buffer. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, reverbLeft: Float32Array, reverbRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * Parameters for the XG insertion effect.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGInsertionParameter {
  /**
   * The channel routed through the insertion effect, 0-based.
   *
   * 127 or any value that's not below the current channel count means OFF.
   */
  partNumber: number;
}
/**
 * A snapshot of a {@link XGInsertionBlock}.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGInsertionBlockSnapshot extends XGInsertionParameter, XGEffectBlockSnapshot {}
/**
 * The Insertion effects provide additional effects for processing individual Parts.
 *
 * The Insertion effects are set up for Insertion routing and can be applied only
 * to a single selected Part.
 *
 * {@link SpessaSynthProcessor} currently has 4 insertion effects. More than one effect can be applied to a single Part (channel).
 *
 * This is a Yamaha XG-compatible insertion interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `xg`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom insertion block.
 * A custom insertion block must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via XG system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [MU128 SOUND LIST & MIDI DATA](https://usa.yamaha.com/files/download/other_assets/1/318081/MU128E2.pdf) (p.42-44) for more information.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGInsertionBlock<Snapshot extends XGInsertionBlockSnapshot = XGInsertionBlockSnapshot> extends XGInsertionParameter, XGEffectBlock<Snapshot> {
  /**
   * Process the effect in insertion mode and **overwrites** it to the input.
   * The DSP honors Dry/Wet in this case.
   *
   * @param inputLeft The input buffer to process. It always starts at index 0.
   * @param inputRight The input buffer to process. It always starts at index 0.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  processInsertion(inputLeft: Float32Array, inputRight: Float32Array, sampleCount: number): void;
}
/**
 * Parameters for the XG variation effect.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGVariationParameter extends XGSystemEffectParameter, XGInsertionParameter {
  /**
   * Indicates if variation is in the insertion mode (CONNECTION).
   * If `false`, then variation is in the `system` mode.
   *
   * The two connection modes work as follows:
   * - `system` routes all channels via sends (like reverb and chorus).
   * - `insertion` routes a single `partNumber` channel straight through. Note that variation is processed last, after all insertion effects.
   */
  insertionMode: boolean;
  /**
   * The amount of variation being sent to the reverb effect.
   *
   * 0 is none, 64 is 0 dB and 127 is +6 dB. The send follows the block's pan, so at the center each side gets -3 dB.
   *
   * > **Note**
   * >
   * > This is only active in the `system` mode.
   */
  sendToReverb: number;
  /**
   * The amount of variation being sent to the chorus effect.
   *
   * 0 is none, 64 is 0 dB and 127 is +6 dB. The send follows the block's pan, so at the center each side gets -3 dB.
   *
   * > **Note**
   * >
   * > This is only active in the `system` mode.
   */
  sendToChorus: number;
}
/**
 * A snapshot of a {@link XGVariationBlock}.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGVariationBlockSnapshot extends XGVariationParameter, XGSystemEffectBlockSnapshot, XGInsertionBlockSnapshot {}
/**
 * The Variation section provides a wealth of additional effects.
 * It features some of the same effects found in the
 * Reverb, Chorus and Insertion sections. This is not mere redundancy; it allows you to use two types of Reverb, Chorus or other effects on different
 * Voices.
 *
 * The Variation section of effects can be applied either to a single selected
 * Part or to all Parts, depending on the connection setting: Insertion or System.
 *
 * This is a Yamaha XG-compatible variation interface.
 *
 * It is used when {@link GlobalMIDIParameter.system} is `xg`.
 *
 * {@link SpessaSynthProcessor} allows you to supply a custom variation block.
 * A custom variation block must implement this interface.
 *
 * ### Editing the parameters
 *
 * Editing the parameters can be done via XG system exclusive messages.
 *
 * > **Tip**
 * >
 * > Refer to [MU128 SOUND LIST & MIDI DATA](https://usa.yamaha.com/files/download/other_assets/1/318081/MU128E2.pdf) (p.41-42) for more information.
 *
 * @group Synthesizer.XG Effects
 */
export interface XGVariationBlock extends XGVariationParameter, XGSystemEffectBlock<XGVariationBlockSnapshot>, XGInsertionBlock<XGVariationBlockSnapshot> {
  /**
   * Process the effect in _system_ mode and **adds** it to the output.
   * Feeds the chorus and reverb buffers according to the send amounts.
   * The DSP's wet is fixed at 100% in this case.
   *
   * @param inputLeft The input buffer to process. It always starts at index 0.
   * @param inputRight The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param chorusLeft The left chorus send buffer. It always starts at index 0.
   * @param chorusRight The right chorus send buffer. It always starts at index 0.
   * @param reverbLeft The left reverb send buffer. It always starts at index 0.
   * @param reverbRight The right reverb send buffer. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix. This will never be larger than {@link SynthProcessorOptions.maxBufferSize} of the parent {@link SpessaSynthProcessor} instance.
   */
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, chorusLeft: Float32Array, chorusRight: Float32Array, reverbLeft: Float32Array, reverbRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * Global System Parameters are API-only parameters
 * that affect the entire synthesizer.
 *
 * They are System Parameters, meaning that they can only be changed via the API,
 * and not via MIDI messages.
 *
 * {@link DEFAULT_GLOBAL_SYSTEM_PARAMETERS} is provided with the library,
 * containing the defaults.
 *
 * Examples:
 *
 * - `voiceCap`
 * - `interpolationType`
 *
 * @group Synthesizer.Parameters
 */
interface GlobalSystemParameter {
  /**
   * If the synthesizer processes the audio effects.
   */
  effectsEnabled: boolean;
  /**
   * If the event system is enabled.
   */
  eventsEnabled: boolean;
  /**
   * The maximum number of voices that can be played at once.
   *
   * > **Warning**
   * >
   * > Increasing this value causes memory allocation for more voices.
   * > It is recommended to set it at the beginning, before rendering audio to avoid GC.
   * > Decreasing it does not cause memory usage change, so it's fine to use.
   */
  voiceCap: number;
  /**
   * Enabling this parameter will cause a new voice allocation when the voice cap is hit, rather than stealing existing voices.
   *
   * > **Warning**
   * >
   * > This is not recommended in real-time environments.
   */
  autoAllocateVoices: boolean;
  /**
   * The reverb effect gain.
   * From 0 to any number. 1 is 100% reverb.
   *
   * Applies to both GS and XG reverb, including XG parts with an insertion effect assigned.
   */
  reverbGain: number;
  /**
   * If the synthesizer should prevent editing of the GS reverb parameters.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the reverb parameters then locking it to prevent changes by MIDI files.
   */
  gsReverbLock: boolean;
  /**
   * If the synthesizer should prevent editing of the XG reverb block.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the reverb parameters then locking it to prevent changes by MIDI files.
   */
  xgReverbLock: boolean;
  /**
   * The chorus effect gain.
   * From 0 to any number. 1 is 100% chorus.
   *
   * Applies to both GS and XG chorus, including XG parts with an insertion effect assigned.
   */
  chorusGain: number;
  /**
   * If the synthesizer should prevent editing of the GS chorus parameters.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the chorus parameters then locking it to prevent changes by MIDI files.
   */
  gsChorusLock: boolean;
  /**
   * If the synthesizer should prevent editing of the XG chorus block.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the chorus parameters then locking it to prevent changes by MIDI files.
   */
  xgChorusLock: boolean;
  /**
   * The GS delay effect gain.
   * From 0 to any number. 1 is 100% delay.
   */
  gsDelayGain: number;
  /**
   * If the synthesizer should prevent editing of the GS delay parameters.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the delay parameters then locking it to prevent changes by MIDI files.
   */
  gsDelayLock: boolean;
  /**
   * If the synthesizer should prevent editing of the GS equalizer parameters.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the equalizer parameters then locking it to prevent changes by MIDI files.
   *
   * > **Warning**
   * >
   * > To lock the channel equalizer switch, lock the {@link ChannelMIDIParameter.eqEnabled `eqEnabled`} parameter instead.
   */
  gsEqualizerLock: boolean;
  /**
   * The XG variation gain when in system mode. {@link XGVariationConnection}
   * From 0 to any number. 1 is 100% variation.
   */
  xgVariationGain: number;
  /**
   * If the synthesizer should prevent editing of the XG variation block.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the variation parameters then locking it to prevent changes by MIDI files.
   */
  xgVariationLock: boolean;
  /**
   * If the synthesizer should prevent editing of the GS insertion effect type and parameters.
   * This effect is modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the insertion effect type and parameters then locking it to prevent changes by MIDI files.
   *
   * > **Warning**
   * >
   * > To lock the channel insertion assign, lock the {@link ChannelMIDIParameter.efxAssign `efxAssign`} parameter instead.
   */
  gsInsertionLock: boolean;
  /**
   * If the synthesizer should prevent editing of _ALL_ the XG insertion (EFFECT 2) blocks.
   * These effects are modified using MIDI system exclusive messages, so
   * the recommended use case would be setting
   * the insertion parameters then locking them to prevent changes by MIDI files.
   */
  xgInsertionLock: boolean;
  /**
   * If the synthesizer should prevent editing of the drum parameters.
   * These params are modified using MIDI system exclusive messages or NRPN, so
   * the recommended use case would be setting
   * the drum parameters then locking it to prevent changes by MIDI files.
   */
  drumLock: boolean;
  /**
   * If the synthesizer should prevent editing of the User Drum Set (GS only) parameters.
   * These params are modified using MIDI system exclusive messages or NRPN, so
   * the recommended use case would be setting
   * the User Drum Set parameters then locking it to prevent changes by MIDI files.
   */
  userDrumLock: boolean;
  /**
   * Forces note killing instead of releasing. Improves performance in black MIDIs.
   */
  blackMIDIMode: boolean;
  /**
   * Synthesizer's device ID for system exclusive messages. Set to -1 to accept all.
   */
  deviceID: number;
  /**
   * Some MIDI synths (most notably Microsoft GS Wavetable Synth) incorrectly treat the "coarse tune" RPN
   * as semitone pitch change instead of true key shift.
   *
   * When this parameter is enabled,
   * {@link GlobalMIDIParameter.keyShift} and {@link ChannelMIDIParameter.keyShift}
   * are treated as semitone pitch changes.
   */
  pitchBasedKeyShift: boolean;
  /**
   * The master gain.
   * From 0 to any number. 1 is 100% volume.
   */
  gain: number;
  /**
   * The master pan.
   * From -1 (left) to 1 (right). 0 is center.
   *
   * This uses the cosine panning law, so the perceived loudness remains constant as the pan changes.
   */
  pan: number;
  /**
   * The global key shift in semitones.
   * Drum channels ignore this value.
   */
  keyShift: number;
  /**
   * The global tuning in cents.
   * Drum channels ignore this value.
   *
   * > **Tip**
   * >
   * > While the range of this parameter is unlimited, it is recommended to keep it in the range of -100 to 100 cents.
   * > The values above that should be applied to `keyShift` instead.
   * > For example, if the target value is 156, the recommended approach is:
   * >
   * > - `keyShift` = 1
   * > - `fineTune` = 56
   */
  fineTune: number;
  /**
   * The interpolation type used for sample playback.
   * Interpolation defines how sample points between the sample data are calculated.
   * This has high cost on performance but can improve the quality.
   */
  interpolationType: InterpolationType;
  /**
   * If the synthesizer should prevent changing the part parameters via NRPN (MSB 0x01).
   * Drum, AWE32 and SF2 NRPNs are not affected.
   * The vibrato NRPNs are only locked when they control the custom vibrato.
   *
   * Channels can override it with {@link ChannelSystemParameter.nrpnParamLock}.
   */
  nrpnParamLock: boolean;
  /**
   * Indicates whether the synthesizer is in monophonic retrigger mode.
   * This emulates the behavior of Microsoft GS Wavetable Synth,
   * Where a new note will kill the previous one if it is still playing.
   */
  monophonicRetrigger: boolean;
  /**
   * If the synthesizer should use the custom vibrato implementation.
   *
   * This effect is modified using NRPN, so
   * the recommended use case would be setting
   * the custom vibrato then locking it to prevent changes by MIDI files.
   *
   * Disabled by default to avoid altering songs that don't expect it.
   */
  customVibrato: boolean;
}
/**
 * Default values for {@link GlobalSystemParameter}s.
 *
 * @group Synthesizer.Parameters
 */
export declare const DEFAULT_GLOBAL_SYSTEM_PARAMETERS: GlobalSystemParameter;
/**
 * Manages the sound banks of the parent {@link SpessaSynthProcessor}.
 *
 * It can be accessed through {@link SpessaSynthProcessor.soundBankManager}.
 *
 * @group Synthesizer.Sound Bank Integration
 */
export declare class SoundBankManager {
  /**
   * All the sound banks, ordered from the most important to the least.
   */
  soundBankList: SoundBankManagerListEntry[];
  private readonly presetListChangeCallback;
  private readonly bankRemovedCallback?;
  private selectablePresetList;
  private _presetList;
  /**
   * The list of all presets in the sound bank stack with bank offsets applied.
   *
   * > **Warning**
   * >
   * > `isDrum` is the correct way of distinguishing between drum and melodic presets.
   * >
   * > _Do not_ use `isGMGSDrum` as the indication!
   */
  get presetList(): MIDIPatchFull[];
  /**
   * The current sound bank priority order.
   *
   * Presets in the first bank override the second bank if they have the same MIDI patch and so on.
   * @returns The IDs of the sound banks in the current order.
   */
  get priorityOrder(): string[];
  /**
   * The current sound bank priority order.
   *
   * Presets in the first bank override the second bank if they have the same MIDI patch and so on.
   * @param newList The new order of sound bank IDs.
   */
  set priorityOrder(newList: string[]);
  /**
   * This method removes a sound bank with a given ID from the sound bank list.
   * @param id The ID of the sound bank to delete.
   * @param reset If the synthesizer should reset (put every channel's controllers back to defaults) after the change.
   * Set it to `false` to keep a song playing, the channels then only update to the new presets.
   * @throws Error An error if there's no sound bank with the given ID.
   */
  deleteSoundBank(id: string, reset?: boolean): void;
  /**
   * Adds a new sound bank with a given ID, or replaces an existing one.
   * @param bank The sound bank to add.
   * @param id The unique ID to assign to the sound bank.
   * If a sound bank with this ID already exists, it will be replaced.
   * @param bankOffset The bank offset of the sound bank. Offsets the bank MSB value of all presets in this sound bank.
   * Presets that would end up above bank 127 are left out.
   * @param reset If the synthesizer should reset (put every channel's controllers back to defaults) after the change.
   * Set it to `false` to keep a song playing, the channels then only update to the new presets.
   */
  addSoundBank(bank: BasicSoundBank, id: string, bankOffset?: number, reset?: boolean): void;
  /**
   * Rebuilds the preset list from the current sound banks.
   * Call it after editing a sound bank that is already added,
   * for example after adding, removing or renumbering presets.
   *
   * The synthesizer then updates its channels to the new presets without resetting,
   * see {@link SpessaSynthProcessor.refreshPresets}.
   */
  refresh(): void;
  private bankRemoved;
  private generatePresetList;
}
/**
 * This class represents a single MIDI 1.0 message.
 *
 * @group MIDI.Protocol
 */
export declare class MIDIMessage {
  /**
   * Absolute number of MIDI ticks from the start of the track.
   * This is only relevant in MIDI sequences.
   */
  ticks: number;
  /**
   * The MIDI message status byte.
   *
   * > **Note**
   * >
   * > For Meta Events, the status byte is the SECOND status byte, not the `0xFF` meta byte!
   */
  statusByte: MIDIMessageType;
  /**
   * The 7-bit binary data of the message.
   *
   * > **Warning**
   * >
   * > For System Exclusive events, the data omits the `0xF0` byte as it is already stored in `statusByte`.
   * > This is very important!
   */
  data: Uint8Array<ArrayBuffer>;
  /**
   * Creates a new MIDI message.
   * @param ticks The MIDI tick time of this event.
   * @param byte The message status byte.
   * @param data The message's binary data.
   */
  constructor(ticks: number, byte: MIDIMessageType, data: Uint8Array<ArrayBuffer>);
  /**
   * Returns a new MIDI Pitch Wheel message.
   * @param ticks The MIDI tick time of this message.
   * @param channel The channel number of this message (0-15).
   * @param value The new 14-bit value (0-16,383), where 8192 is the center (no pitch change).
   */
  static pitchWheel(ticks: number, channel: number, value: number): MIDIMessage;
  /**
   * Returns a new MIDI Channel Pressure message.
   * @param ticks The MIDI tick time of this message.
   * @param channel The channel number of this message (0-15).
   * @param value The pressure (0-127).
   */
  static channelPressure(ticks: number, channel: number, value: number): MIDIMessage;
  /**
   * Returns a new MIDI Program Change message.
   * @param ticks The MIDI tick time of this message.
   * @param channel The channel number of this message (0-15).
   * @param program The MIDI program number (0-127).
   */
  static programChange(ticks: number, channel: number, program: number): MIDIMessage;
  /**
   * Returns a new MIDI Controller Change message.
   * @param ticks The MIDI tick time of this message.
   * @param channel The channel number of this message (0-15).
   * @param controller The MIDI controller number (0-127).
   * @param value The controller value (0-127).
   */
  static controllerChange(ticks: number, channel: number, controller: MIDIController, value: number): MIDIMessage;
  /**
   * Returns a new MIDI System Exclusive message.
   * @param ticks The MIDI tick time of this message.
   * @param data The 7-bit data of the system exclusive message,
   * excluding the starting `0xF0` byte.
   */
  static systemExclusive(ticks: number, data: number[]): MIDIMessage;
  /**
   * Returns a new MIDI Registered Parameter message. Sends both data MSB and LSB.
   * @param ticks The MIDI tick time of the events.
   * @param channel The channel to use (0-15).
   * @param parameter The 14-bit registered parameter number. For example 0 is pitch wheel range.
   * @param value The 14-bit value for this parameter.
   */
  static registeredParameter(ticks: number, channel: number, parameter: number, value: number): MIDIMessage[];
  /**
   * Returns a new MIDI Non-Registered Parameter message. Sends both data MSB and LSB.
   * @param ticks The MIDI tick time of the events.
   * @param channel The channel to use (0-15).
   * @param parameter The 14-bit non-registered parameter number.
   * @param value The 14-bit value for this parameter.
   */
  static nonRegisteredParameter(ticks: number, channel: number, parameter: number, value: number): MIDIMessage[];
}
/**
 * Handlers for tuning SF2 generators with NRPN.
 *
 * @group Synthesizer.Channel
 */
interface ChannelGenerators {
  /**
   * An array of offsets generators for SF2 NRPN support.
   * A value of 0 means no change; -10 means 10 lower, etc.
   */
  offsets: Int16Array;
  /**
   * A small optimization that disables applying offsets until at least one is set.
   */
  offsetsEnabled: boolean;
  /**
   * An array of overrides generators for AWE32 NRPN support.
   * A value of GENERATOR_OVERRIDE_NO_CHANGE_VALUE (32,767) means no change;
   * other values replace current generators.
   */
  overrides: Int16Array;
  /**
   * A small optimization that disables applying overrides until at least one is set.
   */
  overridesEnabled: boolean;
}
/**
 * Represents the [custom channel vibrato](../../../../docs/extra/midi-implementation.md#custom-vibrato)
 * of the channel.
 *
 * @group Synthesizer.Channel
 */
export interface CustomChannelVibrato {
  /**
   * Vibrato depth, in cents.
   */
  depth: number;
  /**
   * Vibrato delay, in seconds from the voice's start time.
   */
  delay: number;
  /**
   * Vibrato rate in Hertz.
   */
  rate: number;
}
/**
 * The state of a channel's GS and XG controller matrix, as stored in a channel snapshot.
 *
 * @group Synthesizer.Snapshots
 */
interface ControllerMatrixSnapshot {
  /**
   * The system of the last written cell. GS applies amplitude linearly, XG in decibels.
   */
  system: "gs" | "xg";
  /**
   * The raw depth bytes, source * destination.
   */
  depths: Uint8Array;
}
/**
 * This interface is a snapshot of a {@link MIDIChannel},
 * capturing its current state, which can be saved and restored.
 *
 * See also {@link SynthesizerSnapshot}.
 *
 * @group Synthesizer.Snapshots
 */
interface ChannelSnapshot {
  /**
   * The currently selected MIDI patch of the channel.
   */
  patch?: MIDIPatchFull;
  /**
   * Indicates the MIDI system when the preset was locked.
   */
  lockedSystem: MIDISystem;
  /**
   * An array of MIDI controllers for the channel.
   * This array is used to store the state of various MIDI controllers
   * such as volume, pan, modulation, etc.
   * @remarks
   * A bit of an explanation:
   * The controller table is stored as an int16 array, it stores 14-bit values, allowing for full 14-bit LSB resolution.
   * The only exception from this are the Registered and Non-Registered Parameter Numbers.
   * Data entries do store it!
   */
  midiControllers: Int16Array;
  /**
   * An array indicating if a controller, at the equivalent index in the {@link MIDIChannel.midiControllers `midiControllers`} array, is locked
   * (i.e., not allowed changing).
   * A locked controller cannot be modified.
   */
  lockedControllers: boolean[];
  /**
   * An array for the MIDI 2.0 Per-note pitch wheels.
   */
  pitchWheels: Int16Array;
  /**
   * Used for handling SF2/AWE32 NRPN generator adjustments.
   */
  generators: ChannelGenerators;
  /**
   * The Channel MIDI Parameters of this channel.
   * These are only editable via MIDI messages.
   */
  midiParameters: ChannelMIDIParameter;
  /**
   * An object indicating if a Channel MIDI parameter, at the equivalent key, is locked
   * (i.e., not allowed changing).
   * A locked parameter cannot be modified.
   */
  lockedMIDIParameters: Record<keyof ChannelMIDIParameter, boolean>;
  /**
   * The Channel System Parameters of this channel.
   * These are only editable via the API.
   */
  systemParameters: ChannelSystemParameter;
  /**
   * An array of octave tuning values for each note on the channel.
   * Each index corresponds to a note (0 = C, 1 = C#, ..., 11 = B).
   * Note: Repeated every 12 notes.
   */
  octaveTuning: Int8Array;
  /**
   * Per-note pitch wheel mode uses the pitchWheels table as source
   * instead of the regular entry in the midiControllers table.
   */
  perNotePitch: boolean;
  /**
   * The vibrato settings for the channel.
   */
  customVibrato: CustomChannelVibrato;
  /**
   * Parameters for each drum instrument.
   */
  drumParams: DrumParameter[];
  /**
   * The GS / XG controller matrix.
   */
  controllerMatrix?: ControllerMatrixSnapshot;
  /**
   * Indicates whether this channel is a drum channel.
   */
  drumChannel: boolean;
  /**
   * The channel's number (0-based index).
   */
  channel: number;
}
/**
 * This interface is a snapshot of a {@link SpessaSynthProcessor},
 * capturing its current state, which can be saved and restored.
 *
 * This can be useful for creating a different processor
 * (for example, for rendering to an audio file)
 * and copying the current processor's state.
 *
 * @group Synthesizer.Snapshots
 */
interface SynthesizerSnapshot {
  /**
   * The snapshots of all MIDI channels of the synth.
   */
  midiChannels: ChannelSnapshot[];
  /**
   * All Global MIDI Parameters of the synthesizer.
   */
  midiParameters: GlobalMIDIParameter;
  /**
   * Locks of all Global MIDI Parameters of the synthesizer.
   */
  lockedMIDIParameters: Record<keyof GlobalMIDIParameter, boolean>;
  /**
   * All Global System Parameters of the synthesizer.
   */
  systemParameters: GlobalSystemParameter;
  /**
   * A snapshot of the reverb processor.
   */
  gsReverbProcessor: GSReverbParameter;
  /**
   * A snapshot of the chorus processor.
   */
  gsChorusProcessor: GSChorusParameter;
  /**
   * A snapshot of the delay processor.
   */
  gsDelayProcessor: GSDelayParameter;
  /**
   * A snapshot of the equalizer processor.
   */
  gsEqualizerProcessor: GSEqualizerParameter;
  /**
   * A snapshot of the GS insertion block.
   */
  gsInsertionBlock: GSInsertionBlockSnapshot;
  /**
   * A snapshot of the XG reverb block.
   */
  xgReverbBlock: XGSystemEffectBlockSnapshot;
  /**
   * A snapshot of the XG chorus block.
   */
  xgChorusBlock: XGChorusBlockSnapshot;
  /**
   * A snapshot of the XG variation block.
   */
  xgVariationBlock: XGVariationBlockSnapshot;
  /**
   * Snapshots of the XG insertion blocks.
   */
  xgInsertionBlocks: XGInsertionBlockSnapshot[];
  /**
   * A snapshot of the User Drum Set parameters.
   */
  userDrumSets: UserDrumSetParameter[][];
}
/**
 * The core synthesis engine of SpessaSynth.
 * This module converts sound bank and MIDI data into PCM audio data.
 * The internal synthesis system is modeled after SoundFont2 synthesis model,
 * with additional extensions and functionality.
 *
 * [MIDI implementation of the synthesizer can be found here.](../../docs/extra/midi-implementation.md)
 *
 * ### Effect processors reference
 *
 * #### GS
 *
 * These are active when {@link GlobalMIDIParameter.system} is set to `gm`, `gm2`, or `gs`.
 *
 * - {@link GSReverbProcessor} - How to implement your own GS reverb processor.
 * - {@link GSChorusProcessor} - How to implement your own GS chorus processor.
 * - {@link GSDelayProcessor} - How to implement your own GS delay processor.
 * - {@link GSInsertionBlock} - How to implement your own GS insertion processor.
 *
 * #### XG
 *
 * These are active when {@link GlobalMIDIParameter.system} is set to `xg`.
 *
 * - {@link XGReverbBlock} - How to implement your own XG reverb processor.
 * - {@link XGChorusBlock} - How to implement your own XG chorus processor.
 * - {@link XGVariationBlock} - How to implement your own XG variation processor.
 * - {@link XGInsertionBlock} - How to implement your own XG insertion processor.
 *
 * ### Managers
 *
 * - {@link SoundBankManager} - Manages the sound banks within the processor.
 *
 * @group Synthesizer
 */
export declare class SpessaSynthProcessor {
  /**
   * A `Promise` that must be awaited before
   * the processor can be used with a compressed sound bank.
   *
   */
  readonly ready: Promise<void>;
  /**
   * All MIDI channels of the synthesizer.
   */
  readonly midiChannels: MIDIChannel[];
  /**
   * The sample rate, in Hertz.
   */
  readonly sampleRate: number;
  /**
   * The global MIDI parameters of the synthesizer.
   * These are only editable via MIDI messages.
   */
  readonly midiParameters: Readonly<GlobalMIDIParameter>;
  /**
   * The global system parameters of the synthesizer.
   * These are only editable via the API.
   *
   * Use {@link SpessaSynthProcessor.setSystemParameter} to set them.
   */
  readonly systemParameters: Readonly<GlobalSystemParameter>;
  /**
   * The current time of the synthesizer, in seconds.
   */
  readonly currentTime: number;
  /**
   * This property can be defined as a function that listens for events.
   * All events are defined in {@link SynthesizerEvent}.
   * It is not called while the `eventsEnabled` system parameter is false.
   *
   * @param event The event that occurred.
   */
  onEventCall?: (event: SynthesizerEventCallback) => unknown;
  /**
   * The sound bank manager, which manages all sound banks and presets.
   */
  readonly soundBankManager: SoundBankManager;
  /**
   * Skip the GS system effects and the equalizer while they have nothing to do.
   */
  private readonly gsReverbGate;
  private readonly gsChorusGate;
  private readonly gsDelayGate;
  private readonly gsEqualizerGate;
  /**
   * Left float32 buffer for processing XG insertion effects in-place.
   * (channel outputs are double precision)
   */
  private readonly xgInsertionBufferL;
  /**
   * Right float32 buffer for processing XG insertion effects in-place.
   */
  private readonly xgInsertionBufferR;
  /**
   * Synth's event queue from the main thread
   */
  private eventQueue;
  /**
   * The time of a single sample, in seconds.
   */
  private readonly sampleTime;
  /**
   * For applying the snapshot after an override sound bank too.
   */
  private savedSnapshot?;
  /**
   * Initializes a new MIDI Synthesizer engine.
   * @param sampleRate The sample rate of the synthesizer, in Hertz.
   * @param opts Additional options when initializing the synthesizer.
   */
  constructor(sampleRate: number, opts?: Partial<SynthProcessorOptions>);
  /**
   * Current total amount of voices that are playing.
   */
  private _voiceCount;
  /**
   * Current total amount of voices that are playing.
   */
  get voiceCount(): number;
  /**
   * The decoded sample data kept under {@link SynthProcessorOptions.decodedSampleBudget}, in bytes.
   * It is only counted when a budget is set.
   */
  get decodedSampleBytes(): number;
  /**
   * Locks or unlocks a given {@link GlobalMIDIParameter}.
   * This prevents any changes to it until it's unlocked.
   * @param parameter The Global MIDI Parameter to lock.
   * @param isLocked If the parameter should be locked.
   */
  lockMIDIParameter<P extends keyof GlobalMIDIParameter>(parameter: P, isLocked: boolean): void;
  /**
   * Sets a {@link GlobalSystemParameter} of the synthesizer.
   * @param parameter The type of the system parameter to set.
   * @param value The value to set for the system parameter.
   */
  setSystemParameter<P extends keyof GlobalSystemParameter>(parameter: P, value: GlobalSystemParameter[P]): void;
  /**
   * A handler for missing presets during program change.
   * By default, it warns to console, unless no sound bank has been added yet.
   * It may be useful for allowing the synthesizer to work without any sound banks.
   * @param patch The MIDI patch that was requested.
   * @param system The MIDI System for the request.
   * @returns If a {@link BasicPreset} instance is returned, it will be used by the channel as a fallback.
   */
  onMissingPreset: (patch: MIDIPatch, system: MIDISystem) => BasicPreset | undefined;
  /**
   * Executes a system exclusive message for the synthesizer.
   *
   * > **Tip**
   * >
   * > Refer to the [MIDI Implementation](../../docs/extra/midi-implementation.md)
   * > for the list of supported System Exclusives.
   *
   * @param syx The system exclusive message as an array of bytes, without the starting `F0` byte.
   * @param channelOffset The channel offset for the message as they usually can only address the first 16 channels.
   * For example, to send a system exclusive on channel 16,
   * send a system exclusive for channel 0 and set an offset of 16.
   * An F5 port select does nothing here, it only works on live input ({@link processMessage}).
   */
  systemExclusive(this: SpessaSynthProcessor, syx: SysExAcceptedArray, channelOffset?: number): void;
  /**
   * Executes a MIDI controller change message on the specified channel.
   * @param channel The MIDI channel to change the controller on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param controller The MIDI controller number (0-127).
   * Refer to the [MIDI Implementation](../../docs/extra/midi-implementation.md) for the list of controllers
   * supported by default.
   * @param value The value of the controller (0-127).
   */
  controllerChange(channel: number, controller: MIDIController, value: number): void;
  /**
   * Executes a MIDI Note On message on the specified channel.
   * Starts playing a note.
   * @param channel The MIDI channel to send the note on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param midiNote The MIDI note number to play.
   * Ranges from 0 to 127.
   * @param velocity The velocity of the note, from 0 to 127.
   * Ranges from 0 to 127, where 127 is the loudest and 1 is the quietest.
   * If the velocity is 0, it will be treated as a Note Off message.
   */
  noteOn(channel: number, midiNote: number, velocity: number): void;
  /**
   * Executes a MIDI Note Off message on the specified channel.
   * Stops playing a note.
   * @param channel The MIDI channel to send the note off.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param midiNote The MIDI note number to stop playing.
   * Ranges from 0 to 127.
   */
  noteOff(channel: number, midiNote: number): void;
  /**
   * Executes a MIDI Poly Pressure (Aftertouch) message on the specified channel.
   * This differs from the Channel Pressure in that it's per-note and not for the whole channel.
   * @param channel The MIDI channel to send the poly pressure on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param midiNote The MIDI note number to apply the pressure to.
   * Ranges from 0 to 127.
   * @param pressure The pressure value, from 0 to 127.
   */
  polyPressure(channel: number, midiNote: number, pressure: number): void;
  /**
   * Executes a MIDI Channel Pressure (Aftertouch) message on the specified channel.
   * @param channel The MIDI channel to send the channel pressure on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param pressure The pressure value, from 0 to 127.
   */
  channelPressure(channel: number, pressure: number): void;
  /**
   * Executes a MIDI Pitch Wheel message on the specified channel.
   * @param channel The MIDI channel to send the pitch wheel on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param pitch The new 14-bit MIDI pitch value (0-16,383). 8,192 is center.
   * @param midiNote The MIDI note number for the per-note pitch wheel mode.
   * Leave unset or set it to -1 for the regular pitch wheel.
   */
  pitchWheel(channel: number, pitch: number, midiNote?: number): void;
  /**
   * Executes a MIDI Program Change message on the specified channel.
   * @param channel The MIDI channel to send the program change on.
   * It usually ranges from 0 to 15, but it depends on the channel count.
   * @param programNumber The program number to change to, from 0 to 127.
   */
  programChange(channel: number, programNumber: number): void;
  /**
   * Stops all notes on all channels.
   * @param force If true, all notes are stopped immediately,
   * otherwise they are stopped gracefully.
   */
  stopAll(force?: boolean): void;
  /**
   * Processes a raw MIDI message and allows scheduling it at a specific time.
   * This is the live input: it follows the F5 port select, which adds its offset to every later message.
   * A queued message uses the port select active when it plays.
   * @param message The binary MIDI message data to process.
   * @param channelOffset The channel offset for the message. It will be added to message's channel number if applicable.
   * @param options Additional options for scheduling the message.
   */
  processMessage(message: SysExAcceptedArray | MIDIMessage, channelOffset?: number, options?: SynthMethodOptions): void;
  /**
   * Processes multiple MIDI messages and allows scheduling them at a specific time.
   * @param messages The binary MIDI messages to process.
   * @param channelOffset The channel offset for the messages. It will be added to messages' channel numbers if applicable.
   * @param options Additional options for scheduling the messages.
   */
  processMessages(messages: (SysExAcceptedArray | MIDIMessage)[], channelOffset?: number, options?: SynthMethodOptions): void;
  /**
   * Destroy the synthesizer processor, clearing all channels and voices.
   *
   * > **Warning**
   * >
   * > This is irreversible, so use with caution.
   */
  destroy(): void;
  /**
   * Applies the snapshot to this `SpessaSynthProcessor` instance.
   *
   * > **Warning**
   * >
   * > This method overrides the existing System Parameters with the ones from the snapshot.
   *
   * If this processor has more XG insertion blocks than the snapshot,
   * the blocks without snapshot data are reset to their defaults.
   *
   * @param snapshot The snapshot to apply.
   */
  applySnapshot(snapshot: SynthesizerSnapshot): void;
  /**
   * Gets a synthesizer snapshot from this processor instance.
   */
  getSnapshot(): SynthesizerSnapshot;
  /**
   * Creates a new MIDI channel and adds it to the synthesizer.
   * Emits a {@link SynthesizerEvent.channelAdded} event.
   */
  createMIDIChannel(): void;
  /**
   * Executes a full system reset of the synthesizer.
   * This will stop all notes and reset all controllers to their default values,
   * except for the locked controllers.
   * @param system The MIDI system to reset the synthesizer to. Defaults to `gs`.
   */
  reset(system?: MIDISystem): void;
  /**
   * Renders Float32 PCM audio data to stereo outputs; buffer size must be equal or smaller than {@link SynthProcessorOptions.maxBufferSize `maxBufferSize`}.
   * All float arrays must have the same length.
   *
   * The audio is added to the existing contents of the output arrays,
   * so make sure to clear them when reusing them.
   *
   * > **Warning**
   * >
   * > This method renders a single quantum of audio.
   * > The LFOs and envelopes are only processed at the beginning.
   * > `sampleCount` cannot exceed `maxBufferSize`. Larger values will throw an exception!
   *
   * > **Tip**
   * >
   * > The legacy `processSplit` method has been superseded in 4.4.0 by process with visualization channels.
   * > This approach allows visualization with insertion effects and upcoming EQ.
   *
   * @param left The left output buffer for PCM data.
   * @param right The right output buffer for PCM data.
   * @param startIndex The offset at which to start rendering audio in the provided arrays. Default is 0.
   * @param sampleCount The number of samples to render.
   * Default is the entire length, starting from `startIndex`.
   * @param channelOutputs optional stereo channel outputs with dry (no effects) PCM data of specific channels.
   * These shouldn't be added to the `left` and `right` outputs. Recommended use-case is visualization.
   */
  process(left: Float32Array, right: Float32Array, startIndex?: number, sampleCount?: number, channelOutputs?: Float32Array[][]): void;
  /**
   * Updates the synthesizer after the added sound banks were edited.
   * It rebuilds the preset list, clears the voice cache,
   * and points every channel at the current preset for its patch.
   *
   * Unlike adding a sound bank, this does not reset the synthesizer or send program changes,
   * so playback continues. Voices that are already playing keep the old data until they end.
   *
   * > **Tip**
   * >
   * > Call it after adding, removing or renumbering presets in a sound bank that is already added.
   * > For edits inside existing presets, {@link clearCache} is enough.
   */
  refreshPresets(): void;
  /**
   * Clears the synthesizer's voice cache.
   * This can be used to hear the changes after editing a {@link BasicSoundBank}
   */
  clearCache(): void;
  updateActiveGSEffects(): void;
  /**
   * Processes an XG insertion block in-place on a channel's output.
   * Channel outputs are double precision, while insertion blocks take float32 buffers.
   * @param block The insertion block to process.
   * @param channel The channel assigned to the block.
   * @param sampleCount The number of samples to process.
   */
  private processXGInsertion;
  private createMIDIChannelInternal;
  private processMessageInternal;
  /**
   * Assigns priorities to the voices.
   * Gets the priority of a voice based on its channel and state.
   * Higher priority means the voice is more important and should be kept longer.
   */
  private assignVoicePriorities;
  private updatePresetList;
  private getDefaultPresets;
  private getCachedVoiceIndex;
}
/**
 * Global MIDI Parameters are MIDI-only parameters
 * that affect the entire synthesizer.
 *
 * They are MIDI Parameters, meaning that they can only be changed via MIDI messages,
 * and not via the API. They get reset via MIDI reset messages.
 *
 * {@link DEFAULT_GLOBAL_MIDI_PARAMETERS} is provided with the library,
 * containing the defaults.
 *
 * They also have an associated event ({@link GlobalMIDIParameterChangeEvent}) and can be locked.
 *
 * Examples:
 *
 * - `system`
 * - `keyShift`
 *
 * @group Synthesizer.Parameters
 */
interface GlobalMIDIParameter {
  /**
   * The currently enabled MIDI system used by the synthesizer.
   * It changes how the synthesizer behaves,
   * including things such as effects or bank selection.
   *
   * It can be changed with a System Exclusive reset message.
   * (GM, GM2, GS, XG)
   */
  system: MIDISystem;
  /**
   * The global key shift in semitones.
   *
   * > **Important**
   * >
   * > Drum channels ignore this value.
   */
  keyShift: number;
  /**
   * The global tuning in cents.
   *
   * > **Important**
   * >
   * > Drum channels ignore this value.
   */
  fineTune: number;
  /**
   * The master volume.
   * From 0 (silent) to 1 (full volume).
   *
   * > **Note**
   * >
   * > This differs from the {@link GlobalSystemParameter.gain `gain`} system parameter in that it is squared internally.
   */
  volume: number;
  /**
   * The master pan.
   * From -1 (left) to 1 (right). 0 is center.
   *
   * This uses the cosine panning law, so the perceived loudness remains constant as the pan changes.
   */
  pan: number;
}
/**
 * Default values for {@link GlobalMIDIParameter}s.
 *
 * @group Synthesizer.Parameters
 */
export declare const DEFAULT_GLOBAL_MIDI_PARAMETERS: GlobalMIDIParameter;
/**
 * Represents an analyzed global MIDI parameter change message.
 *
 * @group MIDI.Protocol
 */
export type GlobalMIDIParameterMessage = { [P in keyof GlobalMIDIParameter]: {
  /**
   * The message type identifier.
   */
  type: "Global MIDI Param";
  /**
   * The global MIDI parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the global MIDI parameter.
   */
  value: GlobalMIDIParameter[P];
}; }[keyof GlobalMIDIParameter];
/**
 * Represents an analyzed channel MIDI parameter change message.
 *
 * > **Note**
 * >
 * > Channel number may be above 15 for multi-port MIDI setups.
 *
 * @group MIDI.Protocol
 */
export type ChannelMIDIParameterMessage = { [P in keyof ChannelMIDIParameter]: {
  /**
   * The message type identifier.
   */
  type: "Channel MIDI Param";
  /**
   * The channel MIDI parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the channel MIDI parameter.
   */
  value: ChannelMIDIParameter[P];
  /**
   * The MIDI channel number (it may be above 15 for multi-port MIDI setups).
   */
  channel: number;
}; }[keyof ChannelMIDIParameter];
/**
 * Represents an analyzed GS Reverb Processor change.
 *
 * @group MIDI.Protocol
 */
export type GSReverbParameterMessage = { [P in keyof GSReverbParameter]: {
  /**
   * The message type identifier.
   */
  type: "GS Reverb Param";
  /**
   * The GS reverb parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the GS reverb parameter.
   */
  value: GSReverbParameter[P];
}; }[keyof GSReverbParameter] | {
  /**
   * The message type identifier.
   */
  type: "GS Reverb Param";
  /**
   * The GS reverb parameter being modified.
   */
  parameter: "macro";
  /**
   * The new value of the GS reverb parameter.
   */
  value: number;
};
/**
 * Represents an analyzed GS Chorus Processor change.
 *
 * @group MIDI.Protocol
 */
export type GSChorusParameterMessage = { [P in keyof GSChorusParameter]: {
  /**
   * The message type identifier.
   */
  type: "GS Chorus Param";
  /**
   * The GS chorus parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the GS chorus parameter.
   */
  value: GSChorusParameter[P];
}; }[keyof GSChorusParameter] | {
  /**
   * The message type identifier.
   */
  type: "GS Chorus Param";
  /**
   * The GS chorus parameter being modified.
   */
  parameter: "macro";
  /**
   * The new value of the GS chorus parameter.
   */
  value: number;
};
/**
 * Represents an analyzed GS Delay Processor change.
 *
 * @group MIDI.Protocol
 */
export type GSDelayParameterMessage = { [P in keyof GSDelayParameter]: {
  /**
   * The message type identifier.
   */
  type: "GS Delay Param";
  /**
   * The GS delay parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the GS delay parameter.
   */
  value: GSDelayParameter[P];
}; }[keyof GSDelayParameter] | {
  /**
   * The message type identifier.
   */
  type: "GS Delay Param";
  /**
   * The GS delay parameter being modified.
   */
  parameter: "macro";
  /**
   * The new value of the GS delay parameter.
   */
  value: number;
};
/**
 * Represents an analyzed GS Equalizer Processor change.
 *
 * @group MIDI.Protocol
 */
export type GSEqualizerParameterMessage = { [P in keyof GSEqualizerParameter]: {
  /**
   * The message type identifier.
   */
  type: "GS Equalizer Param";
  /**
   * The GS equalizer parameter being modified.
   */
  parameter: P;
  /**
   * The new value of the GS equalizer parameter.
   */
  value: GSEqualizerParameter[P];
}; }[keyof GSEqualizerParameter];
/**
 * Represents an analyzed GS Insertion Processor change.
 *
 * @group MIDI.Protocol
 */
export type GSInsertionParameterMessage = {
  /**
   * An insertion effect processor parameter message (Roland GS).
   */
  type: "GS Insertion Param";
  /**
   * The type of the insertion processor.
   */
  parameter: "type";
  /**
   * The value, stored as `MSB << 8 | LSB`.
   */
  value: number;
} | {
  /**
   * An insertion effect processor parameter message (Roland GS).
   */
  type: "GS Insertion Param";
  /**
   * The parameter name that was modified in the processor: a send level or an EFX control setting.
   */
  parameter: Exclude<keyof GSInsertionParameter, "sendEQSwitch">;
  /**
   * The new value of the parameter.
   */
  value: number;
} | {
  /**
   * An insertion effect processor parameter message (Roland GS).
   */
  type: "GS Insertion Param";
  /**
   * The send EQ switch, see {@link GSInsertionParameter.sendEQSwitch}.
   */
  parameter: "sendEQSwitch";
  /**
   * If the insertion output goes through the equalizer.
   */
  value: boolean;
} | {
  /**
   * An insertion effect processor parameter message (Roland GS).
   */
  type: "GS Insertion Param";
  /**
   * The parameter number that was modified in the processor, a 0-based number.
   * These are effect-specific.
   */
  parameter: number;
  /**
   * The new value of the parameter.
   */
  value: number;
};
/**
 * Represents an analyzed Yamaha XG Reverb Processor change.
 *
 * @group MIDI.Protocol
 */
export type XGReverbParameterMessage = {
  /**
   * A reverb effect processor parameter message (Yamaha XG).
   */
  type: "XG Reverb Param";
  /**
   * The reverb type, stored as a 16-bit number `MSB << 8 | LSB`.
   */
  parameter: "type";
  /**
   * The value, stored as `MSB << 8 | LSB`.
   */
  value: number;
} | {
  /**
   * A reverb effect processor parameter message (Yamaha XG).
   */
  type: "XG Reverb Param";
  /**
   * Mixer setting for the reverb block.
   */
  parameter: "return" | "pan";
  /**
   * The new value of the parameter (0-127).
   */
  value: number;
} | {
  /**
   * A reverb effect processor parameter message (Yamaha XG).
   */
  type: "XG Reverb Param";
  /**
   * The 0-based type-specific parameter number (0-15).
   * Meaning depends on the current `type`.
   */
  parameter: number;
  /**
   * The new value of the parameter (0-127).
   */
  value: number;
};
/**
 * Represents an analyzed Yamaha XG Chorus Processor change.
 *
 * @group MIDI.Protocol
 */
export type XGChorusParameterMessage = {
  /**
   * A chorus effect processor parameter message (Yamaha XG).
   */
  type: "XG Chorus Param";
  /**
   * The chorus type, stored as a 16-bit number `MSB << 8 | LSB`.
   */
  parameter: "type";
  /**
   * The value, stored as `MSB << 8 | LSB`.
   */
  value: number;
} | {
  /**
   * A chorus effect processor parameter message (Yamaha XG).
   */
  type: "XG Chorus Param";
  /**
   * Mixer/routing setting for the chorus block.
   */
  parameter: "return" | "pan" | "sendToReverb";
  /**
   * The new value of the parameter (0-127).
   */
  value: number;
} | {
  /**
   * A chorus effect processor parameter message (Yamaha XG).
   */
  type: "XG Chorus Param";
  /**
   * The 0-based type-specific parameter number (0-15).
   * Meaning depends on the current `type`.
   */
  parameter: number;
  /**
   * The new value of the parameter (0-127).
   */
  value: number;
};
/**
 * Variation connection mode:
 * - `system` routes all channels via sends (like reverb and chorus).
 * - `insertion` routes a single `partNumber` channel straight through.
 *
 * @group MIDI.Protocol
 */
export type XGVariationConnection = "system" | "insertion";
/**
 * Represents an analyzed Yamaha XG Variation Processor change.
 *
 * Variation runs either as a system effect (all channels via sends, similarly to reverb and chorus and using the same CC as the GS delay)
 * or as an insertion effect (single `partNumber` channel routed straight
 * through it), selected by `connection`.
 *
 * @group MIDI.Protocol
 */
export type XGVariationParameterMessage = {
  /**
   * A variation effect processor parameter message (Yamaha XG).
   */
  type: "XG Variation Param";
  /**
   * The variation type, stored as a 16-bit number `MSB << 8 | LSB`.
   */
  parameter: "type";
  /**
   * The value, stored as `MSB << 8 | LSB`.
   */
  value: number;
} | {
  /**
   * A variation effect processor parameter message (Yamaha XG).
   */
  type: "XG Variation Param";
  /**
   * Mixer/routing setting for the variation block.
   *
   * `partNumber` is the channel routed through the variation effect in the insertion mode.
   * (0-63 parts, 127 OFF).
   */
  parameter: "return" | "pan" | "sendToReverb" | "sendToChorus" | "partNumber";
  /**
   * The new value of the parameter (0-127).
   */
  value: number;
} | {
  /**
   * A variation effect processor parameter message (Yamaha XG).
   */
  type: "XG Variation Param";
  /**
   * Switches the variation block between system and insertion mode.
   */
  parameter: "connection";
  /**
   * The connection mode.
   */
  value: XGVariationConnection;
} | {
  /**
   * A variation effect processor parameter message (Yamaha XG).
   */
  type: "XG Variation Param";
  /**
   * The 0-based type-specific parameter number (0-15).
   * Meaning depends on the current `type`.
   */
  parameter: number;
  /**
   * The new value of the parameter: two-byte params as
   * `(MSB << 7) | LSB`, single-byte params raw (lower 7 bits).
   */
  value: number;
};
/**
 * Represents an analyzed Yamaha XG Insertion Processor change (EFFECT 2).
 *
 * Insertion runs like variation in `insertion` mode, where it attaches to a single `partNumber` channel and its audio is routed straight through it.
 *
 * @group MIDI.Protocol
 */
export type XGInsertionParameterMessage = {
  /**
   * An insertion effect processor parameter message (Yamaha XG).
   */
  type: "XG Insertion Param";
  /**
   * The insertion effect number.
   * For example 0 is the first insertion effect.
   */
  insertionNumber: number;
  /**
   * The insertion type, stored as a 16-bit number `MSB << 8 | LSB`.
   */
  parameter: "type";
  /**
   * The value, stored as `MSB << 8 | LSB`.
   */
  value: number;
} | {
  /**
   * An insertion effect processor parameter message (Yamaha XG).
   */
  type: "XG Insertion Param";
  /**
   * The insertion effect number (second address byte).
   */
  insertionNumber: number;
  /**
   * The channel routed through the insertion effect
   * (0-63 parts, 127 OFF).
   */
  parameter: "partNumber";
  /**
   * The new value of the parameter.
   */
  value: number;
} | {
  /**
   * An insertion effect processor parameter message (Yamaha XG).
   */
  type: "XG Insertion Param";
  /**
   * The insertion effect number (second address byte).
   */
  insertionNumber: number;
  /**
   * The 0-based type-specific parameter number (0-15).
   * Meaning depends on the current `type`.
   */
  parameter: number;
  /**
   * The new value of the parameter: two-byte params as
   * `(MSB << 7) | LSB`, single-byte params raw (lower 7 bits).
   */
  value: number;
};
/**
 * Represents an analyzed channel drum setup parameter change, set via NRPN.
 *
 * > **Note**
 * >
 * > Channel number may be above 15 for multi-port MIDI setups.
 *
 * @group MIDI.Protocol
 */
export type ChannelDrumSetupMessage = { [K in keyof DrumParameter]: {
  /**
   * A drum setup parameter message, set by NRPN.
   */
  type: "Channel Drum Setup";
  /**
   * The MIDI channel number (it may be above 15).
   */
  channel: number;
  /**
   * The MIDI drum note number being modified.
   */
  key: number;
  /**
   * The drum parameter name.
   */
  parameter: K;
  /**
   * The value for the drum parameter.
   */
  value: DrumParameter[K];
}; }[keyof DrumParameter];
/**
 * Represents an analyzed map drum setup parameter change, set via System Exclusive.
 *
 * @group MIDI.Protocol
 */
export type MapDrumSetupMessage = { [K in keyof DrumParameter]: {
  /**
   * A drum setup parameter message, set by SysEx.
   */
  type: "Map Drum Setup";
  /**
   * The drum map (or drum setup in XG) number, specifying which drum set to edit.
   */
  drumMap: number;
  /**
   * The MIDI drum note number being modified.
   */
  key: number;
  /**
   * The drum parameter name.
   */
  parameter: K;
  /**
   * The value for the drum parameter.
   * GS `pitchCoarse` is converted to semitones assuming the SC-88 resolution (50 cents per step).
   */
  value: DrumParameter[K];
}; }[keyof DrumParameter];
/**
 * The analysis result of an RPN (Registered Parameter Number) or NRPN (Non-Registered Parameter Number) MIDI message.
 *
 * > **Note**
 * >
 * > Channel number may be above 15 for multi-port MIDI setups.
 *
 * @group MIDI.Protocol
 */
export type AnalyzedParameter = {
  /**
   * An unhandled or unrecognized parameter message.
   */
  type: "Other";
} | {
  /**
   * A standard MIDI controller change mapped from an NRPN or parameter.
   */
  type: "Controller Change";
  /**
   * The MIDI controller being modified.
   */
  controller: MIDIController;
  /**
   * The 7-bit controller value (0-127).
   */
  value: number;
  /**
   * The MIDI channel number (it may be above 15).
   */
  channel: number;
} | ChannelMIDIParameterMessage | ChannelDrumSetupMessage;
/**
 * The analysis result of a System Exclusive (SysEx) or (N)RPN MIDI message.
 *
 * Represents various parsed MIDI events, including effect parameters, channel setups,
 * program changes, display data, global parameters, user drum setups, and other analyzed parameters.
 *
 * @group MIDI.Protocol
 */
export type AnalyzedMIDIMessage = AnalyzedParameter | GSReverbParameterMessage | GSChorusParameterMessage | GSDelayParameterMessage | GSEqualizerParameterMessage | GSInsertionParameterMessage | XGReverbParameterMessage | XGChorusParameterMessage | XGVariationParameterMessage | XGInsertionParameterMessage | {
  /**
   * A MIDI program change message configured via System Exclusive.
   */
  type: "Program Change";
  /**
   * The MIDI channel number.
   */
  channel: number;
  /**
   * The MIDI program number (0-127).
   */
  value: number;
} | {
  /**
   * A System Exclusive display data message (e.g., Roland GS or Yamaha XG LCD text or graphic display data).
   */
  type: "Display Data";
} | GlobalMIDIParameterMessage | { [K in keyof UserDrumSetParameter]: {
  /**
   * A user drum set parameter setup message.
   */
  type: "User Drum Setup";
  /**
   * The 0-based user drum set index.
   */
  drumSet: number;
  /**
   * The MIDI note number within the user drum set.
   */
  midiNote: number;
  /**
   * The user drum set parameter name.
   */
  parameter: K;
  /**
   * The value for the user drum set parameter.
   * `pitchCoarse` is in GS steps, see {@link UserDrumSetParameter.pitchCoarse}.
   */
  value: UserDrumSetParameter[K];
}; }[keyof UserDrumSetParameter] | MapDrumSetupMessage;
/**
 * The analysis result of a System Exclusive (SysEx) MIDI message.
 *
 * @group MIDI.Protocol
 */
export type AnalyzedSysExMessage = Exclude<AnalyzedMIDIMessage, ChannelDrumSetupMessage>;
/**
 * A shared interface for all channel events.
 *
 * @group Synthesizer.Events
 */
export interface ChannelEvent {
  /**
   * The MIDI channel number for this event.
   * Usually it ranges from 0 to 15, but it depends on the
   * channel count.
   */
  channel: number;
}
/**
 * This event is triggered when a note is pressed on any channel.
 *
 * > **Note**
 * >
 * > The note events report the direct MIDI note number requested. For the internal note, you can apply the key shift
 * > (drum channels only use the channel system key shift):
 * > ```ts
 * > const channel = synth.midiChannels[event.channel];
 * > const actualNote =
 * >     event.midiNote +
 * >     Math.trunc(
 * >         synth.systemParameters.keyShift +
 * >             synth.midiParameters.keyShift +
 * >             channel.systemParameters.keyShift +
 * >             channel.midiParameters.keyShift
 * >     );
 * > ```
 *
 * @group Synthesizer.Events
 */
export interface NoteOnEvent extends ChannelEvent {
  /**
   * The MIDI key number of the note that was pressed. Ranges from 0 to 127.
   */
  midiNote: number;
  /**
   * The velocity of the note (usually more means louder). Ranges from 0 to 127
   */
  velocity: number;
}
/**
 * This event is triggered when a note is released on any channel.
 *
 * @group Synthesizer.Events
 */
export interface NoteOffEvent extends ChannelEvent {
  /**
   * The MIDI key number of the note that was released. Ranges from 0 to 127.
   */
  midiNote: number;
}
/**
 * This event is triggered when a program is changed on any channel (usually MIDI program change),
 * though [some system exclusives can change it too.](../../docs/extra/midi-implementation.md)
 *
 * It is also called when receiving a system reset message.
 *
 * > **Warning**
 * >
 * > `isDrum` is the correct way of distinguishing between drum and melodic presets.
 * >
 * > _Do not_ use `isGMGSDrum` as the indication!
 *
 * > **Note**
 * >
 * > When no preset is found for the selection, the channel plays nothing and the event has an empty `name`.
 * > The bank and program are then the ones the MIDI data asked for, and `isDrum` is the channel's drum flag.
 *
 * @group Synthesizer.Events
 */
export interface ProgramChangeEvent extends MIDIPatchFull, ChannelEvent {}
/**
 * This event is triggered when a controller is changed on any channel (usually MIDI controller change),
 * though [some system exclusives can change it too.](../../docs/extra/midi-implementation.md)
 *
 * > **Note**
 * >
 * > This event is also called after `reset` if there were any locked controllers.
 * > For example, if CC#1 was locked to 64,
 * > after `reset` a `controllerChange` event will be called with `controller` 1 and `value` 64.
 *
 * @group Synthesizer.Events
 */
export interface ControllerChangeEvent extends ChannelEvent {
  /**
   * The MIDI controller number. Ranges from 0 to 127.
   */
  controller: MIDIController;
  /**
   * The value of the controller.
   */
  value: number;
}
/**
 * This event is triggered when a MIDI polyphonic pressure event is received. This controls the pressure of a single note.
 * It has no effect by default, it has to be assigned with sound bank modulators or system exclusives.
 *
 * @group Synthesizer.Events
 */
export interface PolyPressureEvent extends ChannelEvent {
  /**
   *  The MIDI key number of the note that was affected.
   *  Ranges from 0 to 127.
   */
  midiNote: number;
  /**
   * The new pressure value.
   * Ranges from 0 to 127.
   */
  pressure: number;
}
/**
 * This event is triggered when all voices are stopped on a given channel.
 * Either manually or when receiving a system reset.
 *
 * @group Synthesizer.Events
 */
export interface StopAllEvent extends ChannelEvent {
  /**
   * If the channel was force stopped. (no release time)
   */
  force: boolean;
}
/**
 *
 * This event is triggered when a {@link ChannelMIDIParameter} changes.
 *
 * @group Synthesizer.Events
 */
export type ChannelMIDIParameterChangeEvent = { [P in keyof ChannelMIDIParameter]: ChannelEvent & {
  /**
   * The parameter that was changed.
   */
  parameter: P;
  /**
   * The new value of this parameter.
   */
  value: ChannelMIDIParameter[P];
}; }[keyof ChannelMIDIParameter];
/**
 * The system exclusive data with the message.
 *
 * > **Warning**
 * >
 * > This excludes the starting `F0` byte.
 *
 * @group Synthesizer.Events
 */
export type DisplayMessageData = number[];
/**
 * This event is triggered when a {@link GlobalMIDIParameter} changes.
 *
 * @group Synthesizer.Events
 */
export type GlobalMIDIParameterChangeEvent = { [P in keyof GlobalMIDIParameter]: {
  /**
   * The parameter that was changed.
   */
  parameter: P;
  /**
   * The new value of this parameter.
   */
  value: GlobalMIDIParameter[P];
}; }[keyof GlobalMIDIParameter];
/**
 * The parameter names of an effect processor, or `macro` for the effect's macro.
 *
 * When a macro is applied, an event is first emitted for every parameter it sets,
 * then the `macro` event.
 *
 * @group Synthesizer.Events
 */
export type FXType<K> = Exclude<keyof K, "process" | "getSnapshot" | "applySnapshot" | "clear" | "reset"> | "macro";
/**
 * This event is triggered when an effect processor has one of its parameters changed.
 *
 * The effects and their parameters can be found here:
 *
 * - {@link GSReverbProcessor} (`effect: "gsReverb"`)
 * - {@link GSChorusProcessor} (`effect: "gsChorus"`)
 * - {@link GSDelayProcessor} (`effect: "gsDelay"`)
 * - {@link GSEqualizerProcessor} (`effect: "gsEqualizer"`)
 * - {@link GSInsertionBlock} (`effect: "gsInsertion"`)
 * - {@link XGReverbBlock} (`effect: "xgReverb"`)
 * - {@link XGChorusBlock} (`effect: "xgChorus"`)
 * - {@link XGVariationBlock} (`effect: "xgVariation"`)
 * - {@link XGInsertionBlock} (`effect: "xgInsertion"`)
 *
 *
 * @group Synthesizer.Events
 */
export type EffectChangeEvent = {
  /**
   * The effect that was changed: Roland GS reverb.
   */
  effect: "gsReverb";
  /**
   * The parameter, see {@link GSReverbProcessor}, or `macro` (see {@link FXType}).
   */
  parameter: FXType<GSReverbProcessor>;
  /**
   * The new 7-bit value.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Roland GS chorus.
   */
  effect: "gsChorus";
  /**
   * The parameter, see {@link GSChorusProcessor}, or `macro` (see {@link FXType}).
   */
  parameter: FXType<GSChorusProcessor>;
  /**
   * The new 7-bit value.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Roland GS delay.
   */
  effect: "gsDelay";
  /**
   * The parameter, see {@link GSDelayProcessor}, or `macro` (see {@link FXType}).
   */
  parameter: FXType<GSDelayProcessor>;
  /**
   * The new 7-bit value.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Roland GS equalizer.
   */
  effect: "gsEqualizer";
  /**
   * The parameter, see {@link GSEqualizerParameter}.
   */
  parameter: keyof GSEqualizerParameter;
  /**
   * The new 7-bit value.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Roland GS insertion.
   */
  effect: "gsInsertion";
  /**
   * The parameter that was changed:
   * - `"type"` - 16-bit effect type (`MSB << 8 | LSB`). Note that this resets the parameters and the send levels!
   * - `"sendLevelToReverb" | "sendLevelToChorus" | "sendLevelToDelay"` - send levels (7-bit), see {@link GSInsertionParameter}.
   * - `"controlSource1" | "controlDepth1" | "controlSource2" | "controlDepth2"` - EFX control (7-bit), see {@link GSInsertionParameter}.
   * - `number` - 0-based type-specific EFX parameter index (0-19). EFX parameter 1 is 0. Value is 7-bit.
   */
  parameter: "type" | Exclude<keyof GSInsertionParameter, "sendEQSwitch"> | number;
  /**
   * The new value for the parameter.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Roland GS insertion.
   */
  effect: "gsInsertion";
  /**
   * The send EQ switch, see {@link GSInsertionParameter.sendEQSwitch}.
   */
  parameter: "sendEQSwitch";
  /**
   * If the insertion output goes through the equalizer.
   */
  value: boolean;
} | {
  /**
   * The effect that was changed: Yamaha XG reverb block.
   */
  effect: "xgReverb";
  /**
   * The parameter that was changed:
   * - `"type"` - 16-bit effect type (`MSB << 8 | LSB`). Note that this resets the parameters!
   * - `"return" | "pan"` - common parameters (7-bit).
   * - `number` - 0-based type-specific parameter index (0-15). Value is 14-bit/7-bit. 7-bit values use the lower 7 bits.
   */
  parameter: "type" | "return" | "pan" | number;
  /**
   * The new value for this parameter.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Yamaha XG chorus block.
   */
  effect: "xgChorus";
  /**
   * The parameter that was changed:
   * - `"type"` - 16-bit effect type (`MSB << 8 | LSB`). Note that this resets the parameters!
   * - `"return" | "pan" | "sendToReverb"` - common parameters (7-bit).
   * - `number` - 0-based type-specific parameter index (0-15). Value is 14-bit/7-bit. 7-bit values use the lower 7 bits.
   */
  parameter: "type" | "return" | "pan" | "sendToReverb" | number;
  /**
   * The new value for this parameter.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Yamaha XG variation block.
   */
  effect: "xgVariation";
  /**
   * The parameter that was changed:
   * - `"type"` - 16-bit effect type (`MSB << 8 | LSB`). Note that this resets the parameters!
   * - `"return" | "pan" | "sendToReverb" | "sendToChorus"` - common parameters (7-bit).
   * - `"partNumber"` - the channel routed through the effect in insertion mode (127 = OFF).
   * - `number` - 0-based type-specific parameter index (0-15). Value is 14-bit/7-bit. 7-bit values use the lower 7 bits.
   */
  parameter: "type" | "return" | "pan" | "sendToReverb" | "sendToChorus" | "partNumber" | number;
  /**
   * The new value for this parameter.
   */
  value: number;
} | {
  /**
   * The effect that was changed: Yamaha XG variation block.
   */
  effect: "xgVariation";
  /**
   * Switches the variation block between system and insertion mode.
   *
   * Corresponds to {@link XGVariationBlock.insertionMode}.
   */
  parameter: "connection";
  /**
   * The new connection mode.
   */
  value: XGVariationConnection;
} | {
  /**
   * The effect that was changed: Yamaha XG insertion block (EFFECT 2).
   */
  effect: "xgInsertion";
  /**
   * The 0-based insertion effect number.
   */
  insertionNumber: number;
  /**
   * The parameter that was changed:
   * - `"type"` - 16-bit effect type (`MSB << 8 | LSB`). Note that this resets the parameters!
   * - `"partNumber"` - the channel routed through the insertion effect (127 = OFF).
   * - `number` - 0-based type-specific parameter index (0-15). Value is 14-bit/7-bit. 7-bit values use the lower 7 bits.
   */
  parameter: "type" | "partNumber" | number;
  /**
   * The new value for this parameter.
   */
  value: number;
};
/**
 * This event is triggered when a GS User Drum Set changes.
 *
 * @group Synthesizer.Events
 */
export type UserDrumSetChangeEvent = { [P in keyof UserDrumSetParameter]: {
  /**
   * The drum set that was changed. 0 means User Drum Set 1, and 1 means User Drum Set 2.
   */
  drumSet: number;
  /**
   * The MIDI note number that has been changed in the drum set.
   */
  midiNote: number;
  /**
   * The parameter that was changed.
   */
  parameter: P;
  /**
   * The new value of this parameter.
   */
  value: UserDrumSetParameter[P];
}; }[keyof UserDrumSetParameter];
/**
 *
 * {@link SynthesizerEvent} represents an event that {@link SpessaSynthProcessor} emits.
 *
 * Events can be received by specifying a {@link SpessaSynthProcessor.onEventCall} callback.
 *
 * ## Table summary
 *
 * Here are all the event types {@link SpessaSynthProcessor} emits as a summary.
 *
 *
 * | Name                 | Interface                                 | Description                                     |
 * | -------------------- | ----------------------------------------- | ----------------------------------------------- |
 * | `noteOn`             | {@link NoteOnEvent}                       | Key has been pressed.                           |
 * | `noteOff`            | {@link NoteOffEvent}                      | Key has been released.                          |
 * | `controllerChange`   | {@link ControllerChangeEvent}             | Controller has been changed.                    |
 * | `programChange`      | {@link ProgramChangeEvent}                | Program has been changed.                       |
 * | `polyPressure`       | {@link PolyPressureEvent}                | Note's pressure has been changed.               |
 * | `stopAll`            | {@link StopAllEvent}                      | All voices were stopped on a given channel.     |
 * | `channelAdded`       | —                                         | A new channel was added to the synth.           |
 * | `presetListChange`   | —                                         | The preset list has been changed/initialized.   |
 * | `reset`              | —                                         | The synthesizer is about to be reset.           |
 * | `displayMessage`     | —                                         | The synthesizer has received a display message. |
 * | `globalParamChange`  | {@link GlobalMIDIParameterChangeEvent}    | A global MIDI Parameter has been changed.       |
 * | `channelParamChange` | {@link ChannelMIDIParameterChangeEvent}   | A channel MIDI Parameter has been changed.      |
 * | `effectChange`       | {@link EffectChangeEvent}                 | An effect parameter has been changed.           |
 * | `userDrumSetChange`  | {@link UserDrumSetChangeEvent}            | A GS User Drum Set has been changed.            |
 *
 * > **Note**
 * >
 * > `presetListChange` is the recommended way of retrieving the preset list.
 * > It automatically combines the sound banks and sends the list of presets as they will be played.
 * > It also signals that the sound bank has been fully loaded.
 *
 * > **Note**
 * >
 * > There is no separate channel pressure event.
 * > Channel pressure changes are reported as `channelParamChange` with the `pressure` parameter.
 *
 * @group Synthesizer.Events
 */
export interface SynthesizerEvent {
  /**
   * This event is triggered when a note is pressed on any channel.
   */
  noteOn: NoteOnEvent;
  /**
   * This event is triggered when a note is released on any channel.
   */
  noteOff: NoteOffEvent;
  /**
   * This event is triggered when a controller is changed on any channel (usually MIDI controller change),
   * though [some system exclusives can change it too.](../../docs/extra/midi-implementation.md)
   *
   * > **Note**
   * >
   * > This event is also called after `reset` if there were any locked controllers.
   * > For example, if CC#1 was locked to 64,
   * > after `reset` a `controllerChange` event will be called with `controller` 1 and `value` 64.
   *
   */
  controllerChange: ControllerChangeEvent;
  /**
   * This event is triggered when a program is changed on any channel (usually MIDI program change),
   * though [some system exclusives can change it too.](../../docs/extra/midi-implementation.md)
   *
   * It is also called when receiving a system reset message.
   */
  programChange: ProgramChangeEvent;
  /**
   * This event is triggered when a MIDI polyphonic pressure event is received. This controls the pressure of a single note.
   * It has no effect by default, it has to be assigned with sound bank modulators or system exclusives.
   */
  polyPressure: PolyPressureEvent;
  /**
   * This event is triggered when all voices are stopped on a given channel.
   * Either manually or when receiving a system reset.
   */
  stopAll: StopAllEvent;
  /**
   * This event is triggered when a new channel is added to the synthesizer.
   * Either manually,
   * or when the sequencer detects
   * a Multi-Port MIDI file. Consider reading [About Multi-Port MIDI Files](../../docs/extra/about-multi-port.md)
   */
  channelAdded: void;
  /**
   * This event is triggered when the preset list has been changed or initialized,
   * by adding, removing or changing sound banks, or when a MIDI with an embedded sound bank is loaded.
   * > **Important**
   * >
   * > This is the recommended way of retrieving the preset list,
   * > rather than loading the sound bank manually.
   *
   * The event data is the preset list.
   *
   * > **Warning**
   * >
   * > `isDrum` is the correct way of distinguishing between drum and melodic presets.
   * >
   * > _Do not_ use `isGMGSDrum` as the indication!
   */
  presetListChange: MIDIPatchFull[];
  /**
   * This event is triggered when the synthesizer is about to be reset (all controllers and programs). Effectively a system reset.
   * It is called before anything is reset, so the synthesizer still has its old state at that point.
   *
   * The data is the new system the synthesizer will be reset to.
   *
   * > **Note**
   * >
   * > If there were any locked controllers, they will be restored via a {@link ControllerChangeEvent} after.
   */
  reset: MIDISystem;
  /**
   * This event is triggered when a SysEx to display some text has been received.
   *
   * The data is the entire system exclusive, **excluding the `F0` status byte.**
   *
   * Notable messages that can trigger this event:
   *
   * - GS Display Data (Model ID `0x45`) messages with the first address byte `0x10` or `0x20`
   * - GS Patch Name
   * - GS Drum Map Name
   * - GS User Drum Set Name
   * - XG Display Letter
   * - XG Display Bitmap
   *
   * > **Tip**
   * >
   * > Consider reading [the MIDI implementation](../../docs/extra/midi-implementation.md) to see the supported display messages.
   */
  displayMessage: DisplayMessageData;
  /**
   * This event is triggered when a {@link GlobalMIDIParameter} changes.
   */
  globalParamChange: GlobalMIDIParameterChangeEvent;
  /**
   * This event is triggered when a {@link ChannelMIDIParameter} changes.
   */
  channelParamChange: ChannelMIDIParameterChangeEvent;
  /**
   * This event is triggered when an effect processor has one of its parameters changed.
   *
   * The effects and their parameters can be found here:
   *
   * - {@link GSReverbProcessor} (`effect: "gsReverb"`)
   * - {@link GSChorusProcessor} (`effect: "gsChorus"`)
   * - {@link GSDelayProcessor} (`effect: "gsDelay"`)
   * - {@link GSInsertionBlock} (`effect: "gsInsertion"`)
   * - {@link XGReverbBlock} (`effect: "xgReverb"`)
   * - {@link XGChorusBlock} (`effect: "xgChorus"`)
   * - {@link XGVariationBlock} (`effect: "xgVariation"`)
   * - {@link XGInsertionBlock} (`effect: "xgInsertion"`)
   */
  effectChange: EffectChangeEvent;
  /**
   * This event is triggered when a GS User Drum Set changes.
   */
  userDrumSetChange: UserDrumSetChangeEvent;
}
/**
 * @inheritDoc SynthesizerEvent
 *
 * @group Synthesizer.Events
 */
export type SynthesizerEventCallback = { [K in keyof SynthesizerEvent]: {
  type: K;
  data: SynthesizerEvent[K];
}; }[keyof SynthesizerEvent];
/**
 * The default implementation for {@link XGEffectBlock}.
 *
 * This class represents a single XG effect block.
 * Each block contains a specific processor and may be an insertion or system effect.
 * This class does the mixing and routing of the effect.
 *
 * @group Synthesizer.XG Effects
 */
export declare abstract class DefaultXGEffect implements XGEffectBlock {
  /**
   * The output of the current type, filled by {@link run}.
   */
  protected readonly outputLeft: Float32Array<ArrayBuffer>;
  protected readonly outputRight: Float32Array<ArrayBuffer>;
  /**
   * The types of this block.
   * Effect type: processor.
   */
  private readonly effects;
  /**
   * The type that runs if the selected one and its basic type (LSB 0) are missing.
   */
  private readonly fallback;
  private effect;
  private readonly defaultType;
  private type;
  /**
   * If a parameter was changed since the type was loaded.
   */
  private edited;
  /**
   * Initializes the new XG effect block.
   * @param block The kind of this block.
   * @param defaultType The default effect type.
   * @param fallbackType The type that runs in case the selected one is missing.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   * @hidden
   */
  protected constructor(block: "reverb" | "chorus" | "variation" | "insertion", defaultType: number, fallbackType: number, sampleRate: number, maxBufferSize: number);
  setType(type: number): void;
  getType(): number;
  reset(): void;
  setParameter(param: number, value: number): void;
  getSnapshot(): XGEffectBlockSnapshot;
  applySnapshot(snapshot: XGEffectBlockSnapshot): void;
  /**
   * Clears what the current type was playing, its parameters stay.
   */
  protected clear(): void;
  /**
   * Runs the current type into the output buffers of this block.
   * @param inputLeft The left input. It always starts at index 0.
   * @param inputRight The right input. It always starts at index 0.
   * @param sampleCount The amount of samples to process.
   * @param insertionConnection True if the output is the dry and the wet signal (the Dry/Wet parameter),
   * false if it is the wet signal only.
   */
  protected run(inputLeft: Float32Array, inputRight: Float32Array, sampleCount: number, insertionConnection: boolean): void;
  /**
   * Runs the current type in the insertion connection, replacing the input with its output.
   * @param inputLeft The left input. It always starts at index 0.
   * @param inputRight The right input. It always starts at index 0.
   * @param sampleCount The amount of samples to process.
   */
  protected insert(inputLeft: Float32Array, inputRight: Float32Array, sampleCount: number): void;
  /**
   * Switches to a type with its defaults and an empty memory.
   * @param type The 16-bit type.
   */
  private load;
}
/**
 * The default implementation for {@link XGSystemEffectBlock}.
 *
 * System effects are global and have a send level for each channel, always adding wet output into them.
 *
 * @group Synthesizer.XG Effects
 */
export declare abstract class DefaultXGSystemEffect extends DefaultXGEffect implements XGSystemEffectBlock {
  return: number;
  pan: number;
  /**
   * Resets this block to default values, including the processor type.
   */
  reset(): void;
  /**
   * Gets a snapshot of this XG effect block.
   */
  getSnapshot(): XGSystemEffectBlockSnapshot;
  /**
   * Restores this XG effect block from a snapshot.
   * @param snapshot The snapshot to restore.
   */
  applySnapshot(snapshot: XGSystemEffectBlockSnapshot): void;
  /**
   * Mixes the staged wet output into the system effect destination, applying return and pan.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix.
   */
  protected mixSystemEffect(outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
  /**
   * Sends the wet output to another block. The MU2000 takes the send after the pan and before the return:
   * with the return at 0 the block it sends to still sounds, and with the pan hard left only its left side gets it.
   * @param inputLeft The left input buffer of the block.
   * @param inputRight The right input buffer of the block.
   * @param level The send level (0-127, 64 is 0 dB and 127 is +6 dB).
   * @param sampleCount The amount of samples to mix.
   */
  protected sendToBlock(inputLeft: Float32Array, inputRight: Float32Array, level: number, sampleCount: number): void;
}
/**
 * The default implementation for {@link XGReverbBlock}.
 *
 * The default type is HALL 1. Unknown types use the type with LSB 0, or NO EFFECT (silence) if that is missing too.
 *
 * @group Synthesizer.XG Effects
 * @sealed
 */
export declare class DefaultXGReverb extends DefaultXGSystemEffect implements XGReverbBlock {
  /**
   * Constructs a new default XG reverb processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
}
/**
 * The default implementation for {@link XGChorusBlock}.
 *
 * The default type is CHORUS 1. Unknown types use the type with LSB 0, or NO EFFECT (silence) if that is missing too.
 *
 * @group Synthesizer.XG Effects
 * @sealed
 */
export declare class DefaultXGChorus extends DefaultXGSystemEffect implements XGChorusBlock {
  sendToReverb: number;
  /**
   * Constructs a new default XG chorus processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  /**
   * Resets this block to default values, including the processor type.
   */
  reset(): void;
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, reverbLeft: Float32Array, reverbRight: Float32Array, startIndex: number, sampleCount: number): void;
  setParameter(param: number, value: number): void;
  /**
   * Gets a snapshot of this XG effect block.
   */
  getSnapshot(): {
    sendToReverb: number;
    return: number;
    pan: number;
    type: number;
    params: Int16Array;
  };
  /**
   * Restores this XG effect block from a snapshot.
   * @param snapshot The snapshot to restore.
   */
  applySnapshot(snapshot: XGChorusBlockSnapshot): void;
}
/**
 * The default implementation for {@link XGVariationBlock}.
 *
 * The default type is DELAY L,C,R in the insertion connection.
 * Unknown types use the type with LSB 0, or THRU if that is missing too.
 *
 * @group Synthesizer.XG Effects
 * @sealed
 */
export declare class DefaultXGVariation extends DefaultXGSystemEffect implements XGVariationBlock {
  sendToReverb: number;
  sendToChorus: number;
  private insertion;
  private part;
  /**
   * Constructs a new default XG variation processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  get insertionMode(): boolean;
  set insertionMode(insertion: boolean);
  get partNumber(): number;
  set partNumber(part: number);
  /**
   * Resets this block to default values, including the processor type.
   */
  reset(): void;
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, chorusLeft: Float32Array, chorusRight: Float32Array, reverbLeft: Float32Array, reverbRight: Float32Array, startIndex: number, sampleCount: number): void;
  processInsertion(inputLeft: Float32Array, inputRight: Float32Array, sampleCount: number): void;
  /**
   * Gets a snapshot of this XG effect block.
   */
  getSnapshot(): {
    insertionMode: boolean;
    partNumber: number;
    sendToReverb: number;
    sendToChorus: number;
    return: number;
    pan: number;
    type: number;
    params: Int16Array;
  };
  /**
   * Restores this XG effect block from a snapshot.
   * @param snapshot The snapshot to restore.
   */
  applySnapshot(snapshot: XGVariationBlockSnapshot): void;
}
/**
 * The default implementation for {@link XGInsertionBlock}.
 *
 * The default type is DISTORTION. It has the same types as the variation block, except that `00 00` is THRU.
 * Unknown types use the type with LSB 0, or THRU if that is missing too.
 *
 * @group Synthesizer.XG Effects
 * @sealed
 */
export declare class DefaultXGInsertion extends DefaultXGEffect implements XGInsertionBlock {
  private part;
  /**
   * Constructs a new default XG insertion processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  get partNumber(): number;
  set partNumber(part: number);
  /**
   * Resets this block to default values, including the processor type.
   */
  reset(): void;
  processInsertion(inputLeft: Float32Array, inputRight: Float32Array, sampleCount: number): void;
  /**
   * Gets a snapshot of this XG effect block.
   */
  getSnapshot(): {
    partNumber: number;
    type: number;
    params: Int16Array;
  };
  /**
   * Restores this XG effect block from a snapshot.
   * @param snapshot The snapshot to restore.
   */
  applySnapshot(snapshot: XGInsertionBlockSnapshot): void;
}
/**
 * Represents a single entry in the {@link SoundBankManager} list.
 *
 * @group Synthesizer.Sound Bank Integration
 */
export interface SoundBankManagerListEntry {
  /**
   * The unique string identifier of the sound bank,
   * used to specify which one to add/remove.
   */
  id: string;
  /**
   * The sound bank itself.
   */
  soundBank: BasicSoundBank;
  /**
   * The bank MSB offset for this sound bank.
   * This value will be added to all {@link BasicPreset.bankMSB} fields when resolving the preset list,
   * except for the XG drum banks (120 and 127). The result is capped at 127.
   */
  bankOffset: number;
}
/**
 * Additional scheduling options for {@link SpessaSynthProcessor}.
 *
 * @group Synthesizer.Options
 */
export interface SynthMethodOptions {
  /**
   * The {@link SpessaSynthProcessor.currentTime} when the event should execute, in seconds.
   */
  time: number;
}
/**
 * Additional options when initializing a {@link SpessaSynthProcessor}.
 *
 * @group Synthesizer.Options
 */
export interface SynthProcessorOptions {
  /**
   * The most decoded sample data the synthesizer keeps, in bytes.
   * When over it, the least recently played samples drop their decoded data and decode again when played.
   * Only samples with raw data are dropped, since only they can decode it again. New audio data stays.
   * Defaults to Infinity, which keeps everything.
   *
   * > **Tip**
   * >
   * > Decoded data is 4 bytes per sample point, twice the size of 16-bit data.
   * > This helps with very large sound banks.
   */
  decodedSampleBudget: number;
  /**
   * The maximum buffer size the synthesizer can render at once.
   * Attempting to `.process()` more samples than this will result in an error.
   * Defaults to 128.
   *
   * > **Important**
   * >
   * > It is recommended to not increase this value.
   */
  maxBufferSize: number;
  /**
   * If the synthesizer processes the audio effects.
   * This can be changed later.
   */
  effectsEnabled: boolean;
  /**
   * If the event system is enabled.
   * This can be changed later.
   *
   * Event types are described here: {@link SynthesizerEvent}
   */
  eventsEnabled: boolean;
  /**
   * The initial time of the synthesizer, in seconds.
   */
  initialTime: number;
  /**
   * Optional custom GS reverb processor for the synthesizer. Leave undefined to use {@link DefaultGSReverb}.
   */
  gsReverbProcessor?: GSReverbProcessor;
  /**
   * Optional custom GS chorus processor for the synthesizer. Leave undefined to use {@link DefaultGSChorus}.
   */
  gsChorusProcessor?: GSChorusProcessor;
  /**
   * Optional custom GS delay processor for the synthesizer. Leave undefined to use {@link DefaultGSDelay}.
   */
  gsDelayProcessor?: GSDelayProcessor;
  /**
   * Optional custom GS equalizer processor for the synthesizer. Leave undefined to use {@link DefaultGSEqualizer}.
   */
  gsEqualizerProcessor?: GSEqualizerProcessor;
  /**
   * Optional custom GS insertion block for the synthesizer. Leave undefined to use {@link DefaultGSInsertion}.
   */
  gsInsertionBlock?: GSInsertionBlock;
  /**
   * Optional custom XG reverb block for the synthesizer. Leave undefined to use {@link DefaultXGReverb}.
   *
   * > **Note**
   * >
   * > Only active in XG mode.
   */
  xgReverbBlock?: XGReverbBlock;
  /**
   * Optional custom XG chorus block for the synthesizer. Leave undefined to use {@link DefaultXGChorus}.
   *
   * > **Note**
   * >
   * > Only active in XG mode.
   */
  xgChorusBlock?: XGChorusBlock;
  /**
   * Optional custom XG variation block for the synthesizer. Leave undefined to use {@link DefaultXGVariation}.
   *
   * > **Note**
   * >
   * > Only active in XG mode.
   */
  xgVariationBlock?: XGVariationBlock;
  /**
   * Optional custom XG insertion blocks for the synthesizer. Leave undefined to use {@link DefaultXGInsertion}.
   * Default amount is 4 but theoretically any amount up to 127 (so 128 blocks) can be addressed.
   *
   * > **Note**
   * >
   * > Only active in XG mode.
   */
  xgInsertionBlocks?: XGInsertionBlock[];
}
/**
 * A generic synthesizer patch that can return voice parameters.
 * This is used for the virtual GS user drum preset.
 *
 * @group Synthesizer.Sound Bank Integration
 */
export interface SynthesizerPatch extends MIDIPatchFull {
  /**
   * Returns the voice synthesis data for this preset.
   * @param midiNote the MIDI note number.
   * @param velocity the MIDI velocity.
   * @returns the returned sound data.
   */
  getVoiceParameters(midiNote: number, velocity: number): VoiceParameters[];
}
/**
 * This class represents a single MIDI channel within a {@link SpessaSynthProcessor}.
 *
 * In terms of old sound modules, it can also be considered a "Part", since the receiving MIDI channel number can be changed.
 *
 * @group Synthesizer.Channel
 */
export declare class MIDIChannel {
  /**
   * The currently selected MIDI patch of the channel.
   * > **Note**
   * >
   * > The exact matching preset may not be available in the sound bank list,
   * > but this property represents exactly what MIDI asks for.
   */
  readonly patch: MIDIPatch;
  /**
   * The preset currently assigned to the channel.
   * This property can be set to directly replace a preset on this channel.
   *
   * > **Note**
   * >
   * > This may be undefined in some cases.
   *
   */
  preset?: SynthesizerPatch;
  /**
   * The channel's number (0-based index).
   */
  readonly channel: number;
  /**
   * Current amount of voices that are playing on this channel.
   */
  get voiceCount(): number;
  /**
   * Indicates whether this channel is a drum channel.
   */
  get drumChannel(): boolean;
  /**
   * An array of MIDI controllers for the channel.
   * This array is used to store the state of various MIDI controllers
   * such as volume, pan, modulation, etc.
   *
   * > **Note**
   * >
   * > A bit of an explanation:
   * > The controller table is stored as an `Int16Array`,
   * > each controller as its 7-bit value shifted left by 7 (`value >> 7` gives the controller value).
   * > The LSB controllers (CC 32 to 63) have their own slots.
   * > Only the data entry (CC 6) keeps the data entry LSB (CC 38) in its low 7 bits.
   *
   * > **Warning**
   * >
   * > Readonly, do not modify directly!
   */
  get midiControllers(): Readonly<Int16Array>;
  /**
   * The Channel System Parameters of this channel.
   * These are only editable via the API.
   *
   * Use {@link MIDIChannel.setSystemParameter} to set them.
   */
  get systemParameters(): Readonly<ChannelSystemParameter>;
  /**
   * The Channel MIDI Parameters of this channel.
   * These are only editable via MIDI messages.
   */
  get midiParameters(): Readonly<ChannelMIDIParameter>;
  /**
   * Sets a system parameter of the channel.
   * @param parameter The type of the system parameter to set.
   * @param value The value to set for the system parameter.
   */
  setSystemParameter<P extends keyof ChannelSystemParameter>(parameter: P, value: ChannelSystemParameter[P]): void;
  /**
   * Locks or unlocks a given Channel MIDI Parameter.
   * This prevents any changes to it until it's unlocked.
   * @param parameter The Channel MIDI Parameter to lock.
   * @param isLocked If the parameter should be locked.
   */
  lockMIDIParameter(parameter: keyof ChannelMIDIParameter, isLocked: boolean): void;
  /**
   * Locks or unlocks a given MIDI controller.
   * This prevents any changes to it until it's unlocked.
   * @param controller The MIDI controller number (0-127).
   * @param isLocked If the controller should be locked.
   */
  lockController(this: MIDIChannel, controller: MIDIController, isLocked: boolean): void;
  /**
   * Toggles drums on the channel and keeps the current program number.
   * Executes a program change so the change is immediately audible.
   *
   * > **Note**
   * >
   * > This does _not_ bypass {@link ChannelSystemParameter.presetLock `presetLock`}.
   *
   * @param isDrum If the channel should be a drum channel or not.
   */
  setDrums(isDrum: boolean): void;
  /**
   * Stops all notes on the channel.
   * @param force If true, stops all notes immediately,
   * otherwise applies release time.
   */
  stopAllNotes(force?: boolean): void;
}
/**
 * Channel MIDI Parameters are MIDI-only parameters
 * that affect a single MIDI channel.
 *
 * They are MIDI Parameters, meaning that they can only be changed via MIDI messages,
 * and not via the API. They get reset via MIDI reset messages.
 *
 * {@link DEFAULT_CHANNEL_MIDI_PARAMETERS} is provided with the library,
 * containing the defaults.
 *
 * They also have an associated event ({@link ChannelMIDIParameterChangeEvent}) and can be locked.
 *
 * Examples:
 *
 * - `pitchWheel`
 * - `pressure`
 *
 * @group Synthesizer.Parameters
 */
interface ChannelMIDIParameter {
  /**
   * The current pressure (aftertouch) of this channel.
   */
  pressure: number;
  /**
   * The current pitch wheel value (0-16,383) of this channel.
   */
  pitchWheel: number;
  /**
   * The current pitch wheel range, in semitones.
   */
  pitchWheelRange: number;
  /**
   * The modulation depth range (RPN 5) in cents.
   * Banks read it through the Modulation Depth Range modulator source,
   * where the default modulation wheel to vibrato modulator is 50 cents at the default.
   */
  modulationDepth: number;
  /**
   * The channel's receiving number (0-based index).
   * This allows triggering multiple parts (channels) with a single note message.
   *
   * -1 indicates OFF (no channel).
   *
   * > **Note**
   * >
   * > {@link DEFAULT_CHANNEL_MIDI_PARAMETERS} reports the default as 0, but it is initialized with the corresponding channel's number.
   */
  rxChannel: number;
  /**
   * If the channel is in the poly mode.
   * - `true` - POLY ON - regular playback.
   * - `false` - MONO ON - one note per channel,
   * highest still pressed note is restored after releasing the currently playing one.
   *
   * > **Tip**
   * >
   * > Consider reading [the MIDI Implementation of mono mode.](../../../../../docs/extra/midi-implementation.md#polymono-implementation)
   */
  polyMode: boolean;
  /**
   * The key shift of the channel (in semitones).
   * Drum channels ignore this value.
   *
   * > **Note**
   * >
   * > For `xg` drum channels this instead changes the pitch in semitones.
   */
  keyShift: number;
  /**
   * Cents, RPN/SysEx for fine-tuning.
   * Drum channels ignore this value.
   */
  fineTune: number;
  /**
   * Enables random panning for every note played on this channel.
   *
   * Disabled on any pan (CC#10) changes.
   */
  randomPan: boolean;
  /**
   * Assign mode for the channel:
   * - `0` - A new note will kill the previous one on the same key if it is still playing.
   * - Any other value - A new note will not kill the previous notes (default).
   *
   * While GS and XG differentiate 1 (Limited Multi for GS/Multi for XG) and 2 (Full Multi for GS/Inst (for Drum)),
   * SpessaSynth treats them both as full Multi. (no note killing is performed)
   *
   * This may be useful for emulating SC-55 hi-hat cutoff or MSGS note cutoff.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf), page 238 for more description.
   * > Note that `SAME NOTE NUMBER KEY ON ASSIGN` in XG is also recognized as assign mode.
   */
  assignMode: number;
  /**
   * Indicates whether this channel uses the GS insertion EFX processor.
   */
  efxAssign: boolean;
  /**
   * Indicates whether this channel passes through the GS equalizer (see {@link GSEqualizerProcessor}).
   * Default is `true`, like on the Sound Canvas.
   *
   * > **Note**
   * >
   * > Channels with {@link efxAssign} enabled ignore this.
   * > Their equalizer routing is set by {@link GSInsertionParameter.sendEQSwitch} instead.
   */
  eqEnabled: boolean;
  /**
   * CC1 for GS controller matrix.
   * An arbitrary MIDI controller, which can be bound to any synthesis parameter.
   * Default is 16.
   */
  cc1: MIDIController;
  /**
   * CC2 for GS controller matrix.
   * An arbitrary MIDI controller, which can be bound to any synthesis parameter.
   * Default is 17.
   */
  cc2: MIDIController;
  /**
   * Drum map for system exclusive tracking.
   * Only used for selecting the correct channel when setting drum parameters through sysEx,
   * as those don't specify the channel, but the drum number.
   *
   * For `GS`, default is `1` for channel `9` and `0` for all others.
   *
   * For `XG`, default is `2` for channel `9` and `0` for all others.
   *
   * Setting this to any value other than 0 turns the channel into a drum channel.
   *
   * > **Note**
   * >
   * > {@link DEFAULT_CHANNEL_MIDI_PARAMETERS} reports the default as 0, but each channel is initialized depending on the channel number. See above for details.
   */
  drumMap: number;
  /**
   * The relation between the input and the actual velocity.
   *
   * If Velocity Depth is increased, small differences in your playing dynamics will make a large difference in the loudness of the sound.
   * If Velocity Depth is decreased, even large differences in your playing dynamics will make only a small difference in the loudness of the sound.
   *
   * Examples (with offset being set to normal):
   *
   * - 64 is normal.
   * - 32 is half velocity at max volume.
   * - 127 is max velocity at half volume.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf), page 56.
   */
  velocitySenseDepth: number;
  /**
   * The offset to add to the input velocity.
   *
   * If Velocity Offset is set higher than 64, even softly played notes (i.e., notes with a low velocity)
   * will be sounded loudly. If Velocity Offset is set lower than 64,
   * even strongly played notes (i.e., notes with a high velocity) will be sounded softly.
   *
   * Examples (with depth set to normal):
   *
   * - 64 is normal.
   * - 32 is silent until half velocity, max velocity is half volume.
   * - 96 starts at half volume and reaches max volume at half velocity.
   * - 127 always forces velocity to max.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf), page 56.
   */
  velocitySenseOffset: number;
  /**
   * The dry audio data amount being sent to the output.
   * 127 is full, 0 is none (only effect audio).
   * For example setting dry to 0 and reverb send to 127 results in only reverb.
   * Setting dry to 0 and all sends to 0 effectively mutes the channel.
   *
   * > **Important**
   * >
   * > This parameter is only active when {@link GlobalMIDIParameter.system} is set to `xg` and variation connection is set to system.
   */
  dryLevel: number;
}
/**
 * The default values for {@link ChannelMIDIParameter}s.
 *
 * > **Warning**
 * >
 * > {@link ChannelMIDIParameter.rxChannel `rxChannel`} and {@link ChannelMIDIParameter.drumMap `drumMap`}
 * > have defaults which depend on the channel number.
 * > Please check their descriptions for more details.
 *
 * @group Synthesizer.Parameters
 */
export declare const DEFAULT_CHANNEL_MIDI_PARAMETERS: ChannelMIDIParameter;
/**
 * Represents a value that means "clear this parameter" instead of "replace this parameter with".
 * Essentially:
 * - `undefined` - no change.
 * - `clear` - clear all changes of this parameter from the MIDI file.
 * - `T` - clear all changes of this parameter from the MIDI file and add `T` (replace this parameter with `T`).
 *
 * @group MIDI.Editing
 */
type ClearableParameter<T> = T | "clear";
/**
 * This represents modifications applied to a single MIDI channel when using {@link BasicMIDI.modify}.
 *
 * @group MIDI.Editing
 * */
interface ChannelModification {
  /**
   * All controllers that should be modified for this channel.
   * - Key: the MIDI controller number.
   * - value:
   *   - `"clear"` - all controller changes for this controller are removed.
   *   - `number` - clear + sets the new controller
   *     before the channel's first note-on, re-applying it after every system reset,
   *     effectively locking it to the set value.
   */
  controllers?: Map<MIDIController, ClearableParameter<number>>;
  /**
   * The new program of this channel.
   * - `"clear"` - all program changes for this channel are removed.
   * - {@link MIDIPatch} - clear + sets the new patch according to the MIDI system
   *     before the channel's first note-on, re-applying it after every system reset,
   *     effectively locking it to the set value.
   */
  patch?: ClearableParameter<MIDIPatch>;
  /**
   * The {@link ChannelMIDIParameter} changes for this channel.
   * - Key: the MIDI parameter name.
   * - value:
   *   - `"clear"` - all changes for this parameter are removed.
   *   - `specific value` - clear + sets the new parameter
   *     before the channel's first note-on, re-applying it after every system reset,
   *     effectively locking it to the set value.
   */
  midiParams?: { [P in keyof ChannelMIDIParameter]?: ClearableParameter<ChannelMIDIParameter[P]>; };
  /**
   * The channel key shift in semitones.
   * Note on/off and poly pressure MIDI note numbers are shifted.
   *
   * This differs from the `keyShift` MIDI Parameter in that it shifts the actual note numbers,
   * and doesn't delete or overwrite existing shifts.
   */
  keyShift?: number;
  /**
   * The channel tuning in cents.
   * Tuned using RPN Fine Tune.
   *
   * > **Note**
   * >
   * > Values outside the RPN range [-100; 99.986] get added to the key shift,
   * > so e.g. 150 cents is applied as
   * > +1 semitone + 50 cents.
   *
   *
   * This differs from the `fineTune` MIDI Parameter
   * in that it is relative to the tuning applied in the MIDI file,
   * and it does not overwrite it.
   */
  fineTune?: number;
  /**
   * The channel drum parameter changes, set via NRPN at the channel's first note on.
   * - `"clear"` - all drum parameter changes for this channel are removed
   *   (both NRPN edits and any drum map SysEx edits affecting this channel).
   * - {@link ChannelDrumModification} - modifies the channel's drum notes.
   *
   * > **Note**
   * >
   * > `assignGroup`, `rxNoteOn` and `rxNoteOff` are SysEx-only:
   * > `"clear"` removes them from the file, but they can not be set
   * > and will throw an error if a value is provided.
   */
  drumParams?: ClearableParameter<ChannelDrumModification>;
}
/**
 * All modifications for this User Drum Set.
 * - Key: the MIDI note number for the note to modify.
 * - value:
 *   - `"clear"` - all modifications for this note are removed.
 *   - `object` - partial parameter changes for this note:
 *     - Key: User Drum Set parameter name.
 *     - value:
 *       - `"clear"` - all changes for this parameter are removed.
 *       - `specific value` - clear + insert a message setting this after a reset.
 *
 * @group MIDI.Editing
 */
type UserDrumModification = Map<number, ClearableParameter<{ [P in keyof UserDrumSetParameter]?: ClearableParameter<UserDrumSetParameter[P]>; }>>;
/**
 * All drum note modifications for a single channel.
 * - Key: the MIDI drum key/note number to modify.
 * - value:
 *   - `"clear"` - all drum parameter changes for this note are removed.
 *   - `object` - partial parameter changes for this note:
 *     - Key: drum parameter name.
 *     - value:
 *       - `"clear"` - all changes for this parameter are removed.
 *       - `specific value` - clear + insert a message setting this at the channel's first note on.
 *
 *
 * > **Note**
 * >
 * > `assignGroup`, `rxNoteOn` and `rxNoteOff` are SysEx-only:
 * > `"clear"` removes them from the file, but they can not be set
 * > and will throw an error if a value is provided.
 *
 * @group MIDI.Editing
 */
type ChannelDrumModification = Map<number, ClearableParameter<{ [P in keyof DrumParameter]?: ClearableParameter<DrumParameter[P]>; }>>;
/**
 * Options editing a MIDI sequence using {@link BasicMIDI.modify}.
 *
 * @group MIDI.Editing
 */
interface ModifyMIDIOptions {
  /**
   * The channel changes.
   * - Key: the MIDI channel number.
   * - value:
   *   - `"clear"` - all MIDI messages for this channel, such as Note On are removed.
   *   - {@link ChannelModification} - modifies the channel.
   */
  channels?: Map<number, ClearableParameter<ChannelModification>>;
  /**
   * The User Drum Set changes.
   * - Key: the User Drum Set number, 0 based.
   * 0 is the User Drum Set 1 located at MIDI program 64, and 1 is User Drum Set 2 located at MIDI program 65.
   * - value:
   *   - `"clear"` - all existing changes for this drum set are removed.
   *   - {@link UserDrumModification} - modifies the drum set.
   *
   * > **Note**
   * >
   * > Like on a Sound Canvas, the changes are heard from the next program change that selects the set.
   * > They are written after every system reset, so a song that selects the set after its reset hears them.
   * > With the `system` MIDI parameter set to `"clear"`, they are written before the first note on,
   * > which can come after the song's program change, so the set then plays without them.
   */
  userDrumParams?: Map<number, ClearableParameter<UserDrumModification>>;
  /**
   * The {@link GlobalMIDIParameter} changes.
   * - Key: the MIDI parameter name.
   * - value:
   *   - `"clear"` - all changes for this parameter are removed.
   *   - `specific value` - clear + sets the new parameter,
   *      re-applying it after every system reset,
   *      effectively locking it to the set value.
   *
   * For the `system` parameter specifically:
   * - `"clear"` - deletes every system reset. Setup is inserted
   *   before the first note on without any reset.
   * - `specific value` - replaces every system reset with the desired one.
   *
   * > **Note**
   * >
   * > By default, a meaningful GM reset (one with notes after it)
   * > is replaced with a GS reset (or `fallbackReset`, if set). Set the `system` parameter to `gm`
   * > to keep the GM reset (and replace all others with GM).
   * > This is done to allow the bank selections and other parameters to work.
   */
  midiParams?: { [P in keyof GlobalMIDIParameter]?: ClearableParameter<GlobalMIDIParameter[P]>; };
  /**
   * The desired GS reverb parameters.
   * - `"clear"` - all existing parameter change MIDI messages are removed.
   * - {@link GSReverbParameter} - clear + the new parameters are set via System Exclusive messages.
   */
  gsReverbParams?: ClearableParameter<GSReverbParameter>;
  /**
   * The GS chorus parameters.
   * - `"clear"` - all existing parameter change MIDI messages are cleared.
   * - {@link GSChorusParameter} - clear + the new parameters are set via System Exclusive messages.
   */
  gsChorusParams?: ClearableParameter<GSChorusParameter>;
  /**
   * The GS delay parameters.
   * - `"clear"` - all existing parameter change MIDI messages are cleared.
   * - {@link GSDelayParameter} - clear + the new parameters are set via System Exclusive messages.
   */
  gsDelayParams?: ClearableParameter<GSDelayParameter>;
  /**
   * The GS equalizer parameters.
   * - `"clear"` - all existing parameter change MIDI messages are cleared.
   * - {@link GSEqualizerParameter} - clear + the new parameters are set via System Exclusive messages.
   */
  gsEqualizerParams?: ClearableParameter<GSEqualizerParameter>;
  /**
   * The GS Insertion Effect parameters.
   * - `"clear"` - all existing parameter change MIDI messages are cleared.
   * - {@link GSInsertionBlockSnapshot} - clear + the new parameters are set via System Exclusive messages.
   * The controller values of the EFX control sources are not part of it, they come from the controllers.
   */
  gsInsertionParams?: ClearableParameter<Omit<GSInsertionBlockSnapshot, "controlValues">>;
  /**
   * The desired XG reverb parameters.
   * - `"clear"` - all existing parameter change MIDI messages are removed.
   * - {@link XGSystemEffectBlockSnapshot} - clear + the new parameters are set via System Exclusive messages.
   */
  xgReverbParams?: ClearableParameter<XGSystemEffectBlockSnapshot>;
  /**
   * The desired XG chorus parameters.
   * - `"clear"` - all existing parameter change MIDI messages are removed.
   * - {@link XGChorusBlockSnapshot} - clear + the new parameters are set via System Exclusive messages.
   */
  xgChorusParams?: ClearableParameter<XGChorusBlockSnapshot>;
  /**
   * The desired XG variation parameters.
   * - `"clear"` - all existing parameter change MIDI messages are removed.
   * - {@link XGVariationBlockSnapshot} - clear + the new parameters are set via System Exclusive messages.
   */
  xgVariationParams?: ClearableParameter<XGVariationBlockSnapshot>;
  /**
   * The desired XG insertion parameters.
   * Key is the insertion effect number.
   *
   * Value is:
   * - `"clear"` - all existing parameter change MIDI messages are removed.
   * - {@link XGInsertionBlockSnapshot} - clear + the new parameters are set via System Exclusive messages.
   */
  xgInsertionParams?: Map<number, ClearableParameter<XGInsertionBlockSnapshot>>;
  /**
   * The system reset to add when the file contains no reset.
   * Unlike `midiParams.system`, existing resets are left untouched.
   * Ignored when `midiParams.system` is set (it takes precedence).
   * When `midiParams.system` is `"clear"`, no reset is added,
   * but this still selects the system the setup messages are written for.
   * When unset, the added reset defaults to `"xg"`
   * if only XG setups are requested, otherwise to `"gs"`.
   *
   * Also, if GM resets are replaced, they use this system if provided, otherwise `"gs"`.
   */
  fallbackReset?: MIDISystem;
}
/**
 * RMIDInfoData type represents metadata for an RMIDI file.
 *
 * @group MIDI.Sequence
 */
export interface RMIDInfoData {
  /**
   * The name of the song.
   */
  name: string;
  /**
   * The engineer who worked on the sound bank file.
   */
  engineer: string;
  /**
   * The artist of the MIDI file.
   */
  artist: string;
  /**
   * The album of the song.
   */
  album: string;
  /**
   * The genre of the song.
   */
  genre: string;
  /**
   * The attached picture, usually album cover. Binary data of the image.
   */
  picture: ArrayBuffer;
  /**
   * The comment of the file.
   */
  comment: string;
  /**
   * The creation date of the file. If not provided, current date is used.
   */
  creationDate: Date;
  /**
   * The copyright string.
   * If not provided, `Created using SpessaSynth` is used.
   */
  copyright: string;
  /**
   * The encoding of the RMIDI info.
   */
  infoEncoding: string;
  /**
   * The encoding of the inner MIDI file.
   * Make sure to pick a value acceptable by `TextDecoder`.
   */
  midiEncoding: string;
  /**
   * The software used to write the file.
   * If not provided, `SpessaSynth` is used.
   */
  software: string;
  /**
   * The subject of the file.
   */
  subject: string;
}
/**
 * A single tempo change in a MIDI sequence.
 *
 * @group MIDI.Sequence
 */
export interface TempoChange {
  /**
   * MIDI ticks of the change, absolute value from the start of the MIDI file.
   */
  ticks: number;
  /**
   * New tempo in BPM.
   */
  tempo: number;
}
/**
 * Represents a loop in a {@link BasicMIDI} sequence.
 *
 * @group MIDI.Sequence
 */
export interface MIDILoop {
  /**
   * Start of the loop, in MIDI ticks.
   */
  start: number;
  /**
   * End of the loop, in MIDI ticks.
   */
  end: number;
  /**
   * The type of the loop detected:
   * - Soft - the playback will immediately jump to the loop start pointer without any further processing.
   * - Hard - the playback will quickly process all messages from
   * the start of the file to ensure that synthesizer is in the correct state.
   * This is the default behavior.
   *
   * Soft loop types are enabled for Touhou loop points (CC 2 and CC 4) and RPG Maker loop points (CC 111).
   */
  type: "soft" | "hard";
}
/**
 *
 * The MIDI file track format.
 * Format 0 allows only one track while format 1 allows more than one.
 * Format 2 is very rare and should not be used.
 *
 * @group MIDI.Sequence
 */
export type MIDIFormat = 0 | 1 | 2;
/**
 * A single note's time and velocity, as returned by {@link BasicMIDI.getNoteTimes}.
 *
 * @group MIDI.Sequence
 */
export interface NoteTime {
  /**
   * The MIDI note number.
   */
  midiNote: number;
  /**
   * Start of the note, in seconds.
   */
  start: number;
  /**
   * Length of the note, in seconds.
   */
  length: number;
  /**
   * The MIDI velocity of the note.
   */
  velocity: number;
}
/**
 * Options for writing an RMIDI file.
 *
 * @group MIDI.Files
 */
export interface RMIDIWriteOptions {
  /**
   * The bank offset to apply to the file, an integer from 0 to 127. Defaults to `0`.
   * [See this for more info](https://github.com/spessasus/sf2-rmidi-specification#dbnk-chunk)
   */
  bankOffset: number;
  /**
   * The metadata of the file. If left undefined, some basic metadata (like the song's title) will be copied from the MIDI.
   * All properties are optional.
   *
   * > **Warning**
   * >
   * > Writing always sets the info encoding to `utf-8`,
   * > since the default fields (such as the creation date) are always written.
   * > This behavior is forced due to lack of support for other encodings by the `TextEncoder` class.
   * > Existing info chunks in another encoding (see {@link BasicMIDI.infoEncoding}) are re-encoded to UTF-8.
   *
   */
  metadata: Partial<Omit<RMIDInfoData, "infoEncoding">>;
  /**
   * If the function should correct all program-selects and bank-selects in the MIDI file to reflect the embedded sound bank (i.e., make it [self-contained](https://github.com/spessasus/sf2-rmidi-specification#self-contained-file)).
   * Recommended unless a specific use-case is required. Defaults to `true`.
   */
  correctBankOffset: boolean;
  /**
   * The sound bank instance that `soundBankBinary` contains.
   * Used for correcting bank and program changes when `correctBankOffset` is enabled.
   * If it is omitted, the correction is skipped and a warning is logged.
   */
  soundBank?: BasicSoundBank;
}
/**
 * RIFF Four Character Codes found in the RMIDI INFO chunk.
 *
 * @group Utilities.FourCC
 */
export type RMIDInfoFourCC = "INAM" | "IPRD" | "IALB" | "IART" | "IGNR" | "IPIC" | "ICOP" | "ICRD" | "ICRT" | "ICMT" | "IENG" | "ISFT" | "ISBJ" | "IENC" | "MENC" | "DBNK";
/**
 * A reference to an event in {@link BasicMIDI.timeline}, pointing at its track and its index in that track.
 *
 * @group MIDI.Sequence
 */
export interface TimelineEvent {
  /**
   * The track number of this event.
   */
  tr: number;
  /**
   * The index of this event within the track.
   */
  ev: number;
}
/**
 * An array-like type that can hold System Exclusive message data.
 *
 * @group MIDI.Protocol
 */
export type SysExAcceptedArray = number[] | Uint8Array | Int8Array | Uint8ClampedArray;
/**
 * An interface that represents a virtual sound bank which can return a preset.
 *
 * @group Sound Banks
 */
export interface CallableSoundBank<T extends MIDIPatchFull> {
  /**
   * Returns the matching {@link BasicPreset} instance.
   * This uses the {@link MIDIPatchTools.selectPatch} algorithm for selecting the optimal preset.
   * @param patch The patch to select.
   * @param system The MIDI system to select for.
   * @returns The selected preset.
   */
  getPreset(patch: MIDIPatch, system: MIDISystem): T | undefined;
}
/**
 * Represents a single drum instrument's XG/GS parameters.
 *
 * @group Synthesizer.Drum Sets
 */
export interface DrumParameter {
  /**
   * Pitch offset in semitones. Relative value.
   * May be floating point! (GS half-semitone coarse tune resolution)
   */
  pitchCoarse: number;
  /**
   * Pitch offset in cents. Relative value.
   */
  pitchFine: number;
  /**
   * Level in 0 - 127 range.
   */
  level: number;
  /**
   * Exclusive class override.
   */
  assignGroup: number;
  /**
   * Pan, 1-64-127, 0 is random. This adds to the channel pan!
   */
  pan: number;
  /**
   * Reverb send level 0-127.
   */
  reverbSend: number;
  /**
   * Chorus send level 0-127.
   */
  chorusSend: number;
  /**
   * Variation/delay send level 0-127.
   */
  variationSend: number;
  /**
   * If note on should be received.
   */
  rxNoteOn: boolean;
  /**
   * If note off should be received.
   * Note:
   * Due to the way sound banks implement drums (as 100s release time),
   * this means killing the voice on note off, not releasing it.
   */
  rxNoteOff: boolean;
}
/**
 * Represents a single User Drum Set parameter.
 *
 * > **Tip**
 * >
 * > Consider reading the [MIDI Implementation of the User Drum Set.](../../docs/extra/midi-implementation.md#user-drum-set)
 *
 * @group Synthesizer.Drum Sets
 */
export interface UserDrumSetParameter extends DrumParameter {
  /**
   * Pitch offset in GS steps (the PLAY NOTE NUMBER relative to 60). Relative value.
   * A step is 50 cents, or 100 cents when `sourceDrumSet` is 1 (SC-55 map).
   * The conversion to semitones happens when the drum set is selected.
   */
  pitchCoarse: number;
  /**
   * The source drum set bank LSB number.
   */
  sourceDrumSet: number;
  /**
   * The MIDI program number of the source drum set.
   */
  program: number;
  /**
   * The MIDI key number from the source drum set to bind.
   */
  sourceNoteNumber: number;
}
/**
 * General RIFF (and RIFF64) Four Character Codes defined in the RIFF spec.
 *
 * @group Utilities.FourCC
 */
type GenericRIFFFourCC = "RIFF" | "RIFS" | "LIST" | "INFO";
/**
 * RIFF Four Character Codes found in a WAVE file.
 *
 * @group Utilities.FourCC
 */
type WAVFourCC = "wave" | "cue " | "fmt " | "fact";
/**
 * All RIFF Four Character Codes recognized by the library.
 *
 * @group Utilities.FourCC
 */
type FourCC = GenericRIFFFourCC | SF2InfoFourCC | SF2ChunkFourCC | DLSInfoFourCC | DLSChunkFourCC | RMIDInfoFourCC | WAVFourCC;
export declare const SpessaSynthCoreUtils: {
  ConsoleColors: {
    warn: string;
    unrecognized: string;
    info: string;
    recognized: string;
    value: string;
  };
  readBigEndian: typeof readBigEndian;
  readLittleEndian: typeof readLittleEndian;
  readLittleEndianIndexed: typeof readLittleEndianIndexed;
  readBinaryString: typeof readBinaryString;
  readBinaryStringIndexed: typeof readBinaryStringIndexed;
  readVariableLengthQuantity: typeof readVariableLengthQuantity;
};
/**
 * This class represents a single MIDI track in a {@link BasicMIDI} sequence.
 *
 * @group MIDI.Sequence
 */
export declare class MIDITrack {
  /**
   * The name of this track.
   * Empty if the track has no name.
   */
  name: string;
  /**
   * The MIDI port number used by the track.
   * Will be 0 for non-Multi-Port MIDIs.
   */
  port: number;
  /**
   * A set that contains the MIDI channel numbers (0-15) that have note on events in this track.
   */
  channels: Set<number>;
  /**
   * All the MIDI messages of this track, ordered by their tick time.
   */
  events: Omit<MIDIMessage[], "push" | "splice" | "shift" | "unshift">;
  /**
   * Creates a copy of a `MIDITrack`.
   * @param track The track to copy.
   * @returns The new copy.
   */
  static copyFrom(track: MIDITrack): MIDITrack;
  /**
   * Copies a `MIDITrack` into this track.
   * @param track The track to copy.
   */
  copyFrom(track: MIDITrack): void;
  /**
   * Adds events to the track.
   * @param index The index at which to add these events.
   * @param events The events to add.
   */
  addEvents(index: number, ...events: MIDIMessage[]): void;
  /**
   * Removes an event from the track.
   * @param index The index of the event to remove.
   */
  deleteEvent(index: number): void;
  /**
   * Appends events to the end of the track.
   * @param events The events to add.
   */
  pushEvents(...events: MIDIMessage[]): void;
}
/**
 * BasicMIDI is the base of a complete MIDI file.
 * It represents a single MIDI sequence, with an optional sound bank attached to it.
 *
 * Initialize the class using {@link BasicMIDI.fromArrayBuffer}.
 *
 * @group MIDI
 */
export declare class BasicMIDI {
  /**
   * The tracks in the sequence, represented as an array of {@link MIDITrack}.
   */
  tracks: MIDITrack[];
  /**
   * A flattened, time‑sorted list of all events in the MIDI sequence.
   * The order between the tracks is preserved.
   * Each entry points to the event's track number and its index within that track.
   *
   * > **Tip**
   * >
   * > This is the recommended way of iterating over the MIDI sequence's events.
   *
   * > **Warning**
   * >
   * > Do not change this array.
   * > If you need to edit the file while iterating over it,
   * > consider using {@link BasicMIDI.iterate} instead.
   */
  readonly timeline: readonly Readonly<TimelineEvent>[];
  /**
   * The time division of the MIDI file. The amount of MIDI ticks per beat, usually 480 ticks.
   * Essentially the resolution of the file.
   *
   * For example a time division of 1 would mean that one MIDI tick (the smallest time unit) lasts one beat,
   * so no shorter notes can be stored in the file.
   */
  timeDivision: number;
  /**
   * The duration of the sequence, in seconds.
   *
   * > **Note**
   * >
   * > The MIDI file's duration is the start of the file to {@link BasicMIDI.lastVoiceEventTick}.
   * > To alter the end time,
   * > add a controller change (preferably an unused CC, like CC#50) at the time you want the file to end,
   * > then run {@link BasicMIDI.flush}
   */
  duration: number;
  /**
   * The tempo changes in the sequence, ordered from the last change to the first.
   * Each change is represented by an object with a MIDI tick position and a tempo value in beats per minute.
   *
   * It will always contain at least one tempo change (the default 120BPM at zero ticks).
   *
   * @example
   *
   * ```ts
   * [
   *     {
   *         tempo: 140 // tempo in BPM ,
   *         ticks: 5437 // absolute amount of MIDI Ticks from the start
   *     },
   *
   *     // ...
   *
   *     {
   *         // the default tempo change
   *         tempo: 120,
   *         ticks: 0
   *     }
   * ];
   * ```
   */
  tempoChanges: TempoChange[];
  /**
   * Any extra metadata found in the file.
   * These messages were deemed "interesting" by the parsing algorithm
   * and can be displayed by the MIDI player as some form of metadata.
   */
  extraMetadata: MIDIMessage[];
  /**
   * An array containing the lyrics of the sequence.
   */
  lyrics: MIDIMessage[];
  /**
   * The MIDI tick time of the first note-on event in the MIDI sequence.
   */
  firstNoteOn: number;
  /**
   * The MIDI key range used in the sequence,
   * represented by a minimum and maximum MIDI note numbers.
   */
  keyRange: GenericRange;
  /**
   * The MIDI tick time of the last voice event (such as note-on, note-off, or control change) in the sequence.
   *
   * > **Note**
   * >
   * > To alter the end time,
   * > add a controller change (preferably an unused CC,
   * > like CC#50) at the time you want the file to end,
   * > then run {@link BasicMIDI.flush}
   */
  lastVoiceEventTick: number;
  /**
   * An array of channel offsets for each MIDI port, using the [SpessaSynth method](../../docs/extra/about-multi-port.md#spessasynth-implementation).
   * The index is the port number and the value is the channel offset.
   *
   */
  portChannelOffsetMap: number[];
  /**
   * The loop points (in ticks) of the sequence, including both start and end points.
   *
   * If there's nothing detected, the loop will start from the first note on event and end will be the last voice message.
   * Current looping detection is: CC 2/4 (Touhou), CC 111 (RPG Maker), CC 116/117 and 118/119 (EMIDI/XMI)
   * and the "start", "loopStart" and "loopEnd" markers.
   */
  loop: MIDILoop;
  /**
   * The file name of the MIDI sequence, if provided during parsing.
   */
  fileName?: string;
  /**
   * The [MIDI file format.](https://www.music.mcgill.ca/~ich/classes/mumt306/StandardMIDIfileformat.html#BM2_2) Usually 0 or
   * 1, rarely 2, indicating the type of the MIDI file.
   */
  format: MIDIFormat;
  /**
   * The RMID (Resource-Interchangeable MIDI) info data, if the file is RMID formatted.
   * XMF metadata and converted tracker modules are stored here as well.
   * Otherwise, this object is empty.
   * Info type: Chunk data as a binary array.
   *
   * > **Note**
   * >
   * > Text chunks contain a terminal zero byte, please take that into account when feeding the data to a `TextDecoder`.
   * > {@link BasicMIDI.getRMIDInfo} takes care of this automatically.
   *
   * > **Tip**
   * >
   * > See [SF2 RMIDI Extension Specification](https://github.com/spessasus/sf2-rmidi-specification#readme) for more info.
   */
  rmidiInfo: Partial<Record<keyof RMIDInfoData, Uint8Array<ArrayBuffer>>>;
  /**
   * RMIDI chunks that SpessaSynth does not recognize, kept so {@link BasicMIDI.writeRMIDI} can write them back.
   * Each entry is a complete RIFF chunk (FourCC, size, data and the pad byte).
   *
   * - `info` holds unknown chunks from the `INFO` list.
   * - `file` holds unknown chunks from the main `RIFF` chunk. They get written after the sound bank.
   *
   * > **Tip**
   * >
   * > See [SF2 RMIDI Extension Specification](https://github.com/spessasus/sf2-rmidi-specification#handling-differences) for more info.
   */
  rmidiExtraChunks: {
    info: Uint8Array<ArrayBufferLike>[];
    file: Uint8Array<ArrayBufferLike>[];
  };
  /**
   * The bank offset used for RMID files.
   * Only applies to RMID, for normal MIDIs it's set to 0.
   */
  bankOffset: number;
  /**
   * If the MIDI file is a Soft Karaoke file (.kar), this is set to true.
   * [More information about this format here.](https://www.mixagesoftware.com/en/midikit/help/HTML/karaoke_formats.html)
   */
  isKaraokeFile: boolean;
  /**
   * Indicates if this file is a Multi-Port MIDI file.
   */
  isMultiPort: boolean;
  /**
   * If the MIDI file is a DLS RMIDI file.
   *
   * > **Tip**
   * >
   * > See [SF2 RMIDI Extension Specification](https://github.com/spessasus/sf2-rmidi-specification#readme) for more info.
   */
  isDLSRMIDI: boolean;
  /**
   * The embedded sound bank in the MIDI file, represented as the binary `ArrayBuffer`,
   * if available. It will be undefined for regular MIDI files.
   *
   * > **Warning**
   * >
   * > If the embedded sound bank is defined, {@link SpessaSynthSequencer} will automatically pass it to the synthesizer.
   * > If you want to avoid this behavior, make sure you set it to undefined before passing the BasicMIDI.
   */
  embeddedSoundBank?: ArrayBuffer;
  /**
   * The raw, encoded MIDI name, represented as a Uint8Array.
   * Useful when the MIDI file uses a different code page.
   * Undefined if no MIDI name could be found.
   */
  protected binaryName?: Uint8Array;
  /**
   * The encoding of the RMIDI info in file (for example `Shift_JIS` or `utf-8`), if specified.
   * Otherwise, undefined.
   */
  get infoEncoding(): string | undefined;
  /**
   * Loads a MIDI file (SMF, RMIDI, XMF, Tracker Modules) from a given ArrayBuffer.
   * @param arrayBuffer The ArrayBuffer containing the binary file data.
   * @param fileName The _optional_ name of the file, will be used if the MIDI file does not have a name.
   *
   * @remarks
   * This function reads the MIDI file format, extracts the header and track chunks,
   * and populates the BasicMIDI instance with the parsed data.
   * It supports Standard MIDI Files (SMF), RIFF MIDI (RMIDI), and Extensible Music Format (XMF).
   * It also handles embedded soundbanks in RMIDI and XMF files.
   * Tracker modules are converted into MIDI with an embedded sound bank.
   */
  static fromArrayBuffer(arrayBuffer: ArrayBuffer, fileName?: string): BasicMIDI;
  /**
   * Loads a MIDI file (SMF, RMIDI, XMF, Tracker Modules) from a given file.
   * @param file The file to load.
   */
  static fromFile(file: File): Promise<BasicMIDI>;
  /**
   * Copies a `BasicMIDI` instance, including track data.
   * @param mid The MIDI to copy.
   * @returns The copied MIDI.
   */
  static copyFrom(mid: BasicMIDI): BasicMIDI;
  /**
   * Copies another instance into this `BasicMIDI` instance, including track data.
   * @param mid The MIDI to copy.
   */
  copyFrom(mid: BasicMIDI): void;
  /**
   * Converts MIDI ticks to time in seconds.
   * @param ticks The time in MIDI ticks.
   * @returns The returned value is the time in seconds from the start of the MIDI to the given tick.
   */
  midiTicksToSeconds(ticks: number): number;
  /**
   * Converts seconds to time in MIDI ticks.
   *
   * > **Note**
   * >
   * > The returned value will always be rounded to the nearest integer.
   *
   * @param seconds The time in seconds.
   * @returns The returned value is the time in MIDI ticks from the start of the MIDI to the given second.
   */
  secondsToMIDITicks(seconds: number): number;
  /**
   * Goes through the MIDI file and returns all used program numbers and MIDI key:velocity combinations for them,
   * for a given sound bank (used for capital tone fallback).
   * @param soundbank An instance of the parsed sound bank to "play" the MIDI with.
   *   Anything that implements the {@link BasicSoundBank.getPreset} method.
   *   This can be used to provide custom selectors and sound bank lists.
   * @returns The output data is a key-value pair: {@link MIDIPatchFull} -> `Map<midiNote, Set<velocity>>`
   */
  getUsedProgramsAndKeys<T extends MIDIPatchFull>(soundbank: CallableSoundBank<T>): PresetsWithKeyCombinations<T>;
  /**
   * Preloads all voices for this sequence in a given {@link SpessaSynthProcessor}.
   * This caches all the needed voices for playing back this sequence, resulting in a smooth playback.
   * The sequencer calls this function by default when loading the songs. (it can be disabled: {@link SpessaSynthSequencer.preload}).
   * @param synth The synthesizer to preload.
   */
  preloadSynth(synth: SpessaSynthProcessor): void;
  /**
   * Updates all parameters. Call this after editing the contents of {@link BasicMIDI.tracks} (the events).
   *
   * This updates parameters like `firstNoteOn`, `lastVoiceEventTick` or `loop`.
   *
   * > **Warning**
   * >
   * > Not calling `flush` after making any changes to the track may result in unexpected behavior.
   *
   * @param sortEvents if the events should be sorted by ticks. Recommended to be true.
   */
  flush(sortEvents?: boolean): void;
  /**
   * Calculates all note times in seconds.
   *
   * > **Note**
   * >
   * > MIDI ports are ignored, so the channels of every port are merged into the 16 channels.
   * > For example, channel 1 of port 2 is returned as channel 1.
   *
   * @param minDrumLength In seconds, represents the minimum allowed time for a drum note,
   *   since they sometimes have a length of 0.
   * @returns An array of 16 channels, each channel containing its notes,
   * with their key number, velocity, absolute start time and length in seconds.
   *
   * @example
   * ```ts
   * const data = [
   *     [{ midiNote: 60, velocity: 100, start: 0.5, length: 0.25 }], // channel 1
   *     // other 14 channels...
   *     [{ midiNote: 36, velocity: 96, start: 41.54, length: 0.1 }] // channel 16
   * ];
   * ```
   */
  getNoteTimes(minDrumLength?: number): NoteTime[][];
  /**
   * Exports the midi as a standard MIDI file.
   * @returns A binary representation of the Standard MIDI File.
   *
   * @example
   *
   * Below is a basic example of writing a modified MIDI file:
   *
   * ```ts
   * // Create your midi and synthesizer
   * const midi = BasicMIDI.fromArrayBuffer(yourBufferGoesHere);
   * const synth = new SpessaSynthProcessor(44100);
   *
   * // ...
   *
   * // Get the snapshot and apply it
   * const snapshot = synth.getSnapshot();
   * midi.applySnapshot(snapshot);
   *
   * // Write midi
   * const midiBinary = midi.writeMIDI();
   *
   * // Save the file
   * const blob = new Blob([midiBinary], { type: "audio/midi" });
   * const url = URL.createObjectURL(blob);
   * const a = document.createElement("a");
   * a.href = url;
   * a.download = midi.getName() + ".mid";
   * a.click();
   * ```
   */
  writeMIDI(): ArrayBuffer;
  /**
   * Writes out an RMIDI file (MIDI + SF2 or DLS).
   * [See more info about this format](https://github.com/spessasus/sf2-rmidi-specification#readme).
   *
   * Note that this method modifies the MIDI file in-place.
   *
   *
   * The method is called on a `BasicMIDI` instance;
   * that instance is the MIDI file to embed.
   *
   * > **Warning**
   * >
   * > Do not call in audioWorkletGlobalScope as it uses TextDecoder and TextEncoder.
   * > Bank offset correction (on by default) needs `soundBank`. Without it, the correction is skipped with a warning.
   *
   * > **Tip**
   * >
   * > Use {@link BasicSoundBank.trim} to drastically reduce the file size.
   * > Consider also using compression (like shown in example) to save even more space.
   * > (using both of these methods, I managed to shrink a 1GB sound bank into a 5MB RMIDI!)
   *
   * @param soundBankBinary The binary sound bank (SF2 or DLS) to embed into the file.
   * @param configuration Extra options for writing the file.
   * @returns the binary file data.
   *
   *
   * @example
   *
   * Below is a simple example for exporting an RMIDI file
   *
   * ```html
   * <label for="soundfont_upload">Upload soundfont</label>
   * <input type="file" id="soundfont_upload" />
   * <label for="midi_upload">Upload MIDI</label>
   * <input type="file" id="midi_upload" />
   * <button id="export">Export</button>
   * ```
   *
   * > **Note**
   * >
   * > This example compresses the samples into an SF3 file. `encodeVorbis` stands for your own Ogg Vorbis encoder,
   * > see [Converting Between Formats](../../docs/extra/converting-between-formats.md).
   *
   * ```ts
   * const sfInput = document.getElementById("soundfont_upload");
   * const midiInput = document.getElementById("midi_upload");
   * document.getElementById("export").onclick = async () => {
   *     // get the files
   *     const soundBank = SoundBankLoader.fromArrayBuffer(
   *         await sfInput.files[0].arrayBuffer()
   *     );
   *     const midi = BasicMIDI.fromArrayBuffer(
   *         await midiInput.files[0].arrayBuffer()
   *     );
   *
   *     // trim the soundfont
   *     soundBank.trim(midi.getUsedProgramsAndKeys(soundBank));
   *     // compress the samples to save space, except the compressed ones (A-law too)
   *     for (const sample of soundBank.samples) {
   *         if (AudioFiles.isCompressed(sample.getRawData()) || sample.sampleRate === 0 || sample.sampleLength < 2) continue;
   *         try {
   *             // a copy, since a browser encoder may move the array to a worker
   *             sample.setRawData(await encodeVorbis(sample.getAudioData().slice(), sample.sampleRate), sample.sampleLength);
   *         } catch {
   *             // the sample can't be decoded or encoded, so it stays as it is
   *         }
   *     }
   *     const soundfontBinary = soundBank.writeSF3();
   *     // get the rmidi
   *     const rmidiBinary = midi.writeRMIDI(soundfontBinary, {
   *         soundBank,
   *         metadata: {
   *             name: "A cool song",
   *             artist: "John",
   *             creationDate: new Date(),
   *             album: "John's songs",
   *             genre: "Rock",
   *             comment: "My favorite!"
   *         }
   *     });
   *
   *     // save the file
   *     const blob = new Blob([rmidiBinary], { type: "audio/rmid" });
   *     const url = URL.createObjectURL(blob);
   *     const a = document.createElement("a");
   *     a.href = url;
   *     a.download = midi.getName() + ".rmi";
   *     a.click();
   * };
   * ```
   */
  writeRMIDI(soundBankBinary: ArrayBuffer, configuration?: Partial<RMIDIWriteOptions>): ArrayBuffer;
  /**
   * Allows easily modifying the sequence's programs and controllers.
   * This is a very sophisticated method that supports various MIDI systems
   * and inserts/deletes messages appropriately.
   *
   * This modifies the MIDI sequence _in-place_.
   *
   * @param opts The modifications to apply.
   */
  modify(opts: Partial<ModifyMIDIOptions>): void;
  /**
   * Applies a {@link SynthesizerSnapshot} to the sequence _in place_.
   * This means changing the programs and controllers if they are locked.
   *
   * For example, if channel 1 has locked preset on `Drawbar Organ`,
   * this will remove all program changes for channel 1 and add one before the channel's first note on
   * (and again after every system reset) to change the program to
   * `Drawbar organ` (using bank MSB/LSB and program change).
   * Muted channels are removed from the sequence.
   *
   * > **Warning**
   * >
   * > `fineTune` parameter will be truncated to range -100 to 99 cents.
   * > Overflow will be applied to the `keyShift` parameter.
   *
   * > **Note**
   * >
   * > System Parameters `fineTune` and `keyShift` are passed to the relative tuning parameters of the channels.
   * > MIDI Parameters are passed directly.
   * > Only locked MIDI parameters and controllers are applied.
   *
   * @param snapshot the snapshot to apply.
   */
  applySnapshot(snapshot: SynthesizerSnapshot): void;
  /**
   * Gets the MIDI's decoded name.
   *
   * > **Warning**
   * >
   * > Do not call in audioWorkletGlobalScope as it uses TextDecoder.
   * > The RMIDI encoding overrides the provided encoding.
   *
   * @param encoding The encoding to use if the MIDI uses an extended code page.
   * @returns The name of the song or the file name if it's not specified. Empty otherwise.
   */
  getName(encoding?: string): string | undefined;
  /**
   * Gets the decoded extra metadata as text and removes any unneeded characters (such as `@T` for karaoke files)
   *
   * > **Warning**
   * >
   * > Do not call in audioWorkletGlobalScope as it uses TextDecoder.
   * > The RMIDI encoding overrides the provided encoding.
   *
   * @param encoding The encoding to use if the MIDI uses an extended code page.
   * @returns An array of strings - each `extraMetadata` decoded and sanitized.
   */
  getExtraMetadata(encoding?: string): string[];
  /**
   * Sets a given RMIDI info value.
   *
   * > **Note**
   * >
   * > This sets the Info encoding to `utf-8`.
   * > Text chunks that are already present get re-encoded from their old encoding (IENC) to UTF-8,
   * > so they stay readable. Without IENC, they are assumed to be UTF-8 already, like {@link BasicMIDI.getRMIDInfo} does.
   *
   * > **Warning**
   * >
   * > Do not call in audioWorkletGlobalScope as it uses TextDecoder and TextEncoder.
   *
   * @param infoType The type to set.
   * @param infoData The value to set it to.
   */
  setRMIDInfo<K extends keyof RMIDInfoData>(infoType: K, infoData: RMIDInfoData[K]): void;
  /**
   * Gets a given chunk from the RMIDI information.
   *
   * > **Warning**
   * >
   * > Do not call in audioWorkletGlobalScope as it uses TextDecoder.
   *
   * @param infoType The metadata type.
   * @returns `string`, `Date`, `ArrayBuffer` or undefined if the info is not set (or the creation date cannot be parsed).
   */
  getRMIDInfo<K extends keyof RMIDInfoData>(infoType: K): RMIDInfoData[K] | undefined;
  /**
   * Iterates over the MIDI file, ordered by the time the events happen.
   *
   * > **Tip**
   * >
   * > Consider iterating over the {@link BasicMIDI.timeline} property
   * > if you are not editing the MIDI file in your loop.
   * > It is usually a faster solution and allows custom loops.
   *
   * If the track data is being edited, remember to call {@link BasicMIDI.flush} after editing!
   *
   * @param callback The callback function to process each event.
   */
  iterate(callback: (event: MIDIMessage, trackNumber: number, eventIndexes: number[]) => unknown): void;
  /**
   * INTERNAL USE ONLY!
   */
  protected copyMetadataFrom(mid: BasicMIDI): void;
  /**
   * Parses internal MIDI values
   */
  protected parseInternal(): void;
}
/**
 * Options for initializing the MIDI Builder.
 *
 * @group MIDI.Files
 */
export interface MIDIBuilderOptions {
  /**
   * The MIDI file's tick precision (how many ticks fit in a quarter note).
   * Defaults to 480.
   * See {@link BasicMIDI.timeDivision}
   */
  timeDivision: number;
  /**
   * The MIDI file's initial tempo in BPM.
   * Defaults to 120.
   */
  initialTempo: number;
  /**
   * The MIDI file track format.
   * Format 0 allows only one track while format 1 allows more than one.
   * Format 2 is very rare and is not supported by the builder (an error is thrown).
   * Defaults to 0.
   */
  format: MIDIFormat;
  /**
   * The MIDI file's name. Will be appended to the conductor (first) track and encoded with UTF-8.
   * Defaults to `Untitled song`.
   */
  name: string;
}
/**
 * SpessaSynth allows you to create MIDI files from scratch.
 *
 * `MIDIBuilder` is a class designed to create those files with an easy-to-use API.
 *
 * This class inherits from {@link BasicMIDI} which means it can simply be used with {@link BasicMIDI.writeMIDI}
 * or passed to {@link SpessaSynthSequencer} for playback.
 *
 * > **Warning**
 * >
 * > Remember to call {@link BasicMIDI.flush} after you're done building the file!
 * > Do not use in audioWorkletGlobalScope as it uses TextEncoder.
 *
 * @group MIDI.Files
 */
export declare class MIDIBuilder extends BasicMIDI {
  private encoder;
  /**
   * Creates a new MIDI file.
   * The file is initialized with one track.
   * @param options Optional options for initializing the MIDI sequence.
   */
  constructor(options?: Partial<MIDIBuilderOptions>);
  /**
   * Adds a new Set Tempo event.
   * @param ticks The MIDI tick time of this event.
   * @param tempo The tempo in beats per minute (BPM).
   */
  setTempo(ticks: number, tempo: number): void;
  /**
   * Adds a new MIDI track.
   * @param name The new track's name, will be encoded with UTF-8.
   * @param port The new track's port number. Use 0 if you are not creating a multi-port MIDI file.
   */
  addTrack(name: string, port?: number): void;
  /**
   * Adds a new MIDI Event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param statusByte The MIDI status byte.
   * @param eventData The 7-bit MIDI event data.
   */
  addEvent(ticks: number, track: number, statusByte: MIDIMessageType, eventData: ArrayLike<number>): void;
  /**
   * Adds a new Note On event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param midiNote The MIDI note number (0-127).
   * @param velocity The velocity of the note (0-127). The higher, the louder the note is. Velocity of 0 is interpreted as note-off.
   */
  noteOn(ticks: number, track: number, channel: number, midiNote: number, velocity: number): void;
  /**
   * Adds a new Note Off event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param midiNote The MIDI note number (0-127).
   * @param velocity The optional velocity of the release.
   * This parameter is not recognized by {@link SpessaSynthProcessor} and can safely be left at default.
   */
  noteOff(ticks: number, track: number, channel: number, midiNote: number, velocity?: number): void;
  /**
   * Adds a new Program Change event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param programNumber The MIDI program number to use (0-127).
   */
  programChange(ticks: number, track: number, channel: number, programNumber: number): void;
  /**
   * Adds a new Controller Change event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param controller The MIDI controller number to use (0-127).
   * @param value The new MIDI controller value (0-127).
   */
  controllerChange(ticks: number, track: number, channel: number, controller: MIDIController, value: number): void;
  /**
   * Adds a new Pitch Wheel event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param pitch The new 14-bit value (0-16,383), where 8192 is the center (no pitch change).
   */
  pitchWheel(ticks: number, track: number, channel: number, pitch: number): void;
  /**
   * Adds a new Poly Pressure event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param midiNote The MIDI note number to apply the pressure to (0-127).
   * @param pressure The pressure value (0-127).
   */
  polyPressure(ticks: number, track: number, channel: number, midiNote: number, pressure: number): void;
  /**
   * Adds a new Channel Pressure event.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param channel The channel to use (0-15).
   * @param pressure The pressure value (0-127)
   */
  channelPressure(ticks: number, track: number, channel: number, pressure: number): void;
  /**
   * Adds a new System Exclusive.
   * @param ticks The MIDI tick time of this event.
   * @param track The MIDI track number to put this event on.
   * @param data The 7-bit System Exclusive data, without the `0xF0` status byte.
   */
  systemExclusive(ticks: number, track: number, data: SysExAcceptedArray): void;
  /**
   * Selects a new Registered Parameter Number.
   * @param ticks The MIDI tick time of the events.
   * @param track The MIDI track number to put these events on.
   * @param channel The channel to use (0-15).
   * @param parameter The 14-bit registered parameter number. For example 0 is pitch wheel range.
   * @param value The 14-bit value for this parameter.
   */
  registeredParameter(ticks: number, track: number, channel: number, parameter: number, value: number): void;
  /**
   * Selects a new Non-Registered Parameter Number.
   * @param ticks The MIDI tick time of the events.
   * @param track The MIDI track number to put these events on.
   * @param channel The channel to use (0-15).
   * @param parameter The 14-bit non-registered parameter number.
   * @param value The 14-bit value for this parameter.
   */
  nonRegisteredParameter(ticks: number, track: number, channel: number, parameter: number, value: number): void;
}
/**
 * This class contains useful utilities for manipulating and parsing System Exclusive and other MIDI 1.0 messages.
 *
 * @group MIDI.Protocol
 */
export declare class MIDIUtils {
  private constructor();
  /**
   * Analyzes a MIDI System Exclusive message
   * and returns an identification and data for it.
   *
   * > **Note**
   * >
   * > Bulk dump and other sysExes are supported so this method may return more than one result.
   *
   * @param syx The System Exclusive message, WITHOUT the first `0xF0` System Exclusive byte!
   * @returns The analysis result(s) of the message.
   */
  static analyzeSysEx(syx: SysExAcceptedArray): AnalyzedSysExMessage[];
  /**
   * Analyzes a MIDI Registered Parameter Number
   * and returns an identification and data for it.
   * @param channel The MIDI channel number.
   * @param rpn The 14-bit RPN number.
   * @param value The 14-bit value for that number.
   * @returns The analysis result of the message.
   */
  static analyzeRPN(channel: number, rpn: number, value: number): AnalyzedParameter;
  /**
   * Analyzes a MIDI Non-Registered Parameter Number
   * and returns an identification and data for it.
   * @param channel The MIDI channel number.
   * @param nrpn The 14-bit NRPN number.
   * @param value The 14-bit value for that number.
   * @param drumPitchStep The drum pitch coarse resolution in semitones.
   * 0.5 for GS (SC-88 and above), 1 for XG and the SC-55 drum map (bank LSB 1).
   * @returns The analysis result of the message.
   */
  static analyzeNRPN(channel: number, nrpn: number, value: number, drumPitchStep?: number): AnalyzedParameter;
  /**
   * Returns a MIDI event needed to set the given GS Reverb Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set, or `"macro"` to select a reverb macro.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this GS Reverb Parameter.
   */
  static setGSReverbParameter<P extends GSReverbParameterMessage["parameter"]>(ticks: number, parameter: P, value: Extract<GSReverbParameterMessage, {
    parameter: P;
  }>["value"]): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given GS Chorus Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set, or `"macro"` to select a chorus macro.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this GS Chorus Parameter.
   */
  static setGSChorusParameter<P extends GSChorusParameterMessage["parameter"]>(ticks: number, parameter: P, value: Extract<GSChorusParameterMessage, {
    parameter: P;
  }>["value"]): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given GS Delay Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set, or `"macro"` to select a delay macro.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this GS Delay Parameter.
   */
  static setGSDelayParameter<P extends GSDelayParameterMessage["parameter"]>(ticks: number, parameter: P, value: Extract<GSDelayParameterMessage, {
    parameter: P;
  }>["value"]): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given GS Equalizer Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this GS Equalizer Parameter.
   */
  static setGSEqualizerParameter(ticks: number, parameter: GSEqualizerParameterMessage["parameter"], value: number): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given GS Insertion Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set: `"type"`, a send level or EFX control name (see {@link GSInsertionParameter}),
   * or a 0-based effect-specific parameter number (0-19).
   * @param value The value to set it to. A boolean for `"sendEQSwitch"`.
   * @returns The {@link MIDIMessage} needed to set this GS Insertion Parameter.
   */
  static setGSInsertionParameter(ticks: number, parameter: GSInsertionParameterMessage["parameter"], value: number | boolean): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given XG Reverb Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set:
   * - `"type"` (16-bit),
   * - `"return"`, `"pan"` (7-bit),
   * - 0-based type-specific parameter number (0-15) (7-bit).
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this XG Reverb Parameter.
   */
  static setXGReverbParameter(ticks: number, parameter: XGReverbParameterMessage["parameter"], value: number): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given XG Chorus Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set:
   * - `"type"` (16-bit),
   * - `"return"`, `"pan"`, `"sendToReverb"` (7-bit),
   * - 0-based type-specific parameter number (0-15) (7-bit).
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this XG Chorus Parameter.
   */
  static setXGChorusParameter(ticks: number, parameter: XGChorusParameterMessage["parameter"], value: number): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given XG Variation Parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param parameter The parameter to set:
   * - `"type"` (16-bit),
   * - `"return"`, `"pan"`, `"sendToReverb"`, `"sendToChorus"` (7-bit),
   * - `"connection"` (`"system"` or `"insertion"`)
   * - `"partNumber"` (insertion target, generally 0-63),
   * - 0-based type-specific parameter number (0-15) (14-bit) Note that for 7-bit parameters, only the lower 7 bits will be used.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this XG Variation Parameter.
   */
  static setXGVariationParameter<P extends XGVariationParameterMessage["parameter"]>(ticks: number, parameter: P, value: P extends "connection" ? XGVariationConnection : number): MIDIMessage;
  /**
   * Returns a MIDI event needed to set the given XG Insertion Parameter (EFFECT 2).
   * @param ticks The MIDI tick time for the output event.
   * @param insertionNumber The insertion effect number (second address byte).
   * @param parameter The parameter to set:
   * - `"type"` (16-bit),
   * - `"partNumber"` (insertion target),
   * - or a 0-based type-specific parameter number (0-15) (14-bit) Note that for 7-bit parameters, only the lower 7 bits will be used. If the 14-bit parameter has MSB of zero, the LSB-only version will be used.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this XG Insertion Parameter.
   */
  static setXGInsertionParameter(ticks: number, insertionNumber: number, parameter: XGInsertionParameterMessage["parameter"], value: number): MIDIMessage;
  /**
   * Returns a list of MIDI events needed to set the given parameter.
   * @param ticks The MIDI tick time for output events.
   * @param system If the message has multiple ways of setting it,
   * this selects the preferred way. Otherwise, it prefers Universal (GM).
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @returns The list of {@link MIDIMessage}s needed to set this Global MIDI Parameter.
   */
  static setGlobalMIDIParameter<P extends keyof GlobalMIDIParameter>(ticks: number, system: MIDISystem, parameter: P, value: GlobalMIDIParameter[P]): MIDIMessage[];
  /**
   * Returns a list of MIDI events needed to set the given parameter.
   * @param ticks The MIDI tick time for output events.
   * @param channel The channel number. Channels above 15 are wrapped to 0-15, so the port offset is ignored.
   * @param system If the message has multiple ways of setting it,
   * this selects the preferred way. Otherwise, it prefers Universal (GM).
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @returns The list of {@link MIDIMessage}s needed to set this Channel MIDI Parameter.
   */
  static setChannelMIDIParameter<P extends keyof ChannelMIDIParameter>(ticks: number, channel: number, system: MIDISystem, parameter: P, value: ChannelMIDIParameter[P]): MIDIMessage[];
  /**
   * Returns a MIDI event needed to set the given drum map parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param map The GS drum map/XG drum setup number.
   * @param system The system to prepare the message for. Any value other than `xg` will result in a GS-style message.
   * @param key The MIDI drum key/note number to modify.
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @param gsDrumPitchStep The GS drum pitch coarse resolution in semitones.
   * 0.5 for SC-88 and above, 1 for the SC-55 drum map (bank LSB 1). XG always uses 1.
   * @returns The {@link MIDIMessage} needed to set this drum map parameter.
   */
  static setDrumMapParameter<P extends keyof DrumParameter>(ticks: number, map: number, system: MIDISystem, key: number, parameter: P, value: DrumParameter[P], gsDrumPitchStep?: number): MIDIMessage;
  /**
   * Returns a list of MIDI events needed to set the given channel drum parameter via NRPN.
   * @param ticks The MIDI tick time of the events.
   * @param channel The MIDI channel number.
   * @param key The MIDI drum key/note number to modify.
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @param drumPitchStep The drum pitch coarse resolution in semitones.
   * 0.5 for GS (SC-88 and above), 1 for XG and the SC-55 drum map (bank LSB 1).
   * @returns The list of {@link MIDIMessage}s needed to set this channel drum parameter.
   */
  static setDrumChannelParameter<P extends keyof DrumParameter>(ticks: number, channel: number, key: number, parameter: P, value: DrumParameter[P], drumPitchStep?: number): MIDIMessage[];
  /**
   * Returns a MIDI event needed to set the given GS User Drum Set parameter.
   * @param ticks The MIDI tick time for the output event.
   * @param drumSet The drum set to modify, either 0 or 1.
   * @param midiNote The MIDI note number of the drum key to modify.
   * @param parameter The parameter to set.
   * @param value The value to set it to.
   * @returns The {@link MIDIMessage} needed to set this User Drum Set parameter.
   */
  static setUserDrumParameter<P extends keyof UserDrumSetParameter>(ticks: number, drumSet: number, midiNote: number, parameter: P, value: UserDrumSetParameter[P]): MIDIMessage;
  /**
   * Converts GS part number to MIDI channel number.
   * @param part The part number.
   * @returns The MIDI Channel number.
   */
  static gsPartToChannel(part: number): number;
  /**
   * Converts MIDI channel number to GS "part number".
   * @param channel The MIDI channel number.
   * @returns The GS part number.
   */
  static channelToGSPart(channel: number): number;
  /**
   * Gets raw GS Data set 1 (DT1) System Exclusive message bytes.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf)
   * > for the addresses for specific parameters.
   *
   * @param a1 Address 1
   * @param a2 Address 2
   * @param a3 Address 3
   * @param data Data, can be multiple bytes.
   * @returns The binary data of the MIDI message, excluding the starting `0xF0` byte.
   */
  static gs(a1: number, a2: number, a3: number, data: number[]): number[];
  /**
   * Gets a GS Data set 1 (DT1) System Exclusive MIDI message.
   *
   * > **Tip**
   * >
   * > Refer to [SC-8850 Owner's Manual](https://cdn.roland.com/assets/media/pdf/SC-8850_OM.pdf)
   * > for the addresses for specific parameters.
   *
   * @param ticks The MIDI tick time of the message.
   * @param a1 Address 1
   * @param a2 Address 2
   * @param a3 Address 3
   * @param data Data, can be multiple bytes.
   * @returns The System Exclusive MIDI message.
   */
  static gsMessage(ticks: number, a1: number, a2: number, a3: number, data: number[]): MIDIMessage;
  /**
   * Gets raw XG System Exclusive message bytes.
   * @param a1 Address 1
   * @param a2 Address 2
   * @param a3 Address 3
   * @param data Data, can be multiple bytes.
   * @returns The binary data of the MIDI message, excluding the starting `0xF0` byte.
   */
  static xg(a1: number, a2: number, a3: number, data: number[]): number[];
  /**
   * Gets a XG System Exclusive MIDI message.
   * @param ticks The tick time of the message.
   * @param a1 Address 1
   * @param a2 Address 2
   * @param a3 Address 3
   * @param data Data, can be multiple bytes.
   * @returns The System Exclusive MIDI message.
   */
  static xgMessage(ticks: number, a1: number, a2: number, a3: number, data: number[]): MIDIMessage;
  /**
   * Gets a raw Device Control System Exclusive message bytes.
   * @param subID The sub ID.
   * @param data Data, can be multiple bytes.
   * @returns The binary MIDI message data, excluding the starting `0xF0` byte.
   */
  static deviceControl(subID: number, data: number[]): number[];
  /**
   * Gets a Device Control System Exclusive MIDI message.
   * @param ticks The tick time of the message.
   * @param subID The sub ID.
   * @param data Data, can be multiple bytes.
   * @returns The system exclusive MIDI message.
   */
  static deviceControlMessage(ticks: number, subID: number, data: number[]): MIDIMessage;
  /**
   * Gets a selected reset System Exclusive MIDI message.
   * @param ticks The tick time of the message.
   * @param system The system to reset into.
   * @returns The system exclusive MIDI message.
   */
  static reset(ticks: number, system: MIDISystem): MIDIMessage;
  /**
   * Returns the GS or XG SysEx message that sets a part parameter of the given channel.
   * @param ticks The MIDI tick time for the output event.
   * @param channel The channel number (0-15).
   * @param system The system to prepare the message for. Any value other than `xg` will result in a GS-style message.
   * @param parameter The parameter to set.
   * @param data The 7-bit data byte.
   */
  private static partParamMessage;
  private static analyzeGM;
  private static analyzeXG;
  private static analyzeGS;
  private static handleSingleUserDrum;
}
/**
 * This class contains various utilities for manipulating {@link DrumParameter}s.
 *
 * @group Synthesizer.Drum Sets
 */
export declare class DrumParameterUtils {
  /**
   * Default drum parameter data.
   */
  static readonly DEFAULT_DATA: readonly DrumParameter[];
  /**
   * Default User Drum parameter data.
   */
  static readonly DEFAULT_USER_DATA: readonly UserDrumSetParameter[];
  /**
   * Copies the drum data into a specified drum parameter instance.
   * @param source the drum parameter instance to copy from.
   * @param dest the drum parameter instance to copy into.
   */
  static copyInto(source: DrumParameter, dest: DrumParameter): void;
  /**
   * Checks if this drum parameter is the default.
   * @param param the param to check.
   * @param midiNote the MIDI note of this parameter.
   */
  static isDefault(param: DrumParameter, midiNote: number): boolean;
  /**
   * Checks if this user Drum Set Parameter is the default.
   * @param param the param to check.
   * @param midiNote the MIDI note of this parameter.
   */
  static isUserDefault(param: UserDrumSetParameter, midiNote: number): boolean;
  /**
   * Copies the user drum data into a specified drum parameter instance.
   * @param source the user drum parameter instance to copy from.
   * @param dest the user drum parameter instance to copy into.
   */
  static copyIntoUser(source: UserDrumSetParameter, dest: UserDrumSetParameter): void;
}
/**
 * {@link SequencerEvent} represents an event that {@link SpessaSynthSequencer} emits.
 *
 * Events can be received by specifying a {@link SpessaSynthSequencer.onEventCall} callback.
 *
 * @group Sequencer
 */
export interface SequencerEvent {
  /**
   * This event is called when a MIDI message is sent and {@link SpessaSynthSequencer.externalMIDIPlayback `externalMIDIPlayback`} is true.
   */
  midiMessage: {
    /**
     * The binary MIDI message data.
     */
    message: number[];
    /**
     * The value of {@link SpessaSynthProcessor.currentTime} when this event was sent.
     * Use this for scheduling MIDI messages to your external MIDI device.
     */
    time: number;
    /**
     * The channel offset of this message, it is useful for multi-port MIDI files.
     * For example, offset of 0 means the first 16 channels (0-15). Offset of 16 means the second port (channels 16-31).
     * The second port could be routed to a second MIDI output or a second MIDI device.
     */
    channelOffset: number;
  };
  /**
   * This event is called when {@link SpessaSynthSequencer.currentTime} is changed.
   *
   * This event also gets called when a song gets changed.
   */
  timeChange: {
    /**
     * The new time in seconds.
     */
    newTime: number;
  };
  /**
   * This event is called when the song finishes and the playback stops.
   * It is not called when pausing manually.
   *
   * With more than one song in the list, the sequencer moves on to the next song instead,
   * so this event is not called, unless `autoNextSong` is off.
   *
   * A song with a duration of 0 plays like any other, for 0 seconds, and a list goes on after it.
   * A list of only such songs ends as soon as it loads, and `play` refuses to start it.
   * This event comes only if the sequencer was playing. A paused sequencer just stays paused at the end of the song.
   */
  songEnded: object;
  /**
   * This event is called when the song changes.
   */
  songChange: {
    /**
     * The new {@link SpessaSynthSequencer.songIndex}.
     * If shuffle mode is enabled, this is the index in the shuffled song list, not in {@link SpessaSynthSequencer.songs}.
     */
    songIndex: number;
  };
  /**
   *  This event is called when the song list changes.
   */
  songListChange: {
    /**
     * The new song list.
     */
    newSongList: BasicMIDI[];
  };
  /**
   * This event is called when a MIDI Meta event is encountered.
   *
   * It may be useful for listening for events such as tempo change or lyric event.
   */
  metaEvent: {
    /**
     * The MIDI message of the meta event.
     */
    event: MIDIMessage;
    /**
     * The index of the track where the meta event was encountered.
     */
    trackIndex: number;
  };
  /**
   * This event is called when the loop count changes (decreases).
   */
  loopCountChange: {
    /**
     * The new loop count.
     */
    newCount: number;
  };
}
/**
 * @inheritDoc SequencerEvent
 *
 * @group Sequencer
 */
export type SequencerEventCallback = { [K in keyof SequencerEvent]: {
  type: K;
  data: SequencerEvent[K];
}; }[keyof SequencerEvent];
/**
 * This module is responsible for playing back {@link BasicMIDI} sequences to {@link SpessaSynthProcessor}.
 *
 * @group Sequencer
 */
export declare class SpessaSynthSequencer {
  /**
   * Sequencer's current song list.
   */
  songs: BasicMIDI[];
  /**
   * The shuffled song indexes.
   * These will be played in order when the shuffle mode is enabled.
   */
  readonly shuffledSongIndexes: number[];
  /**
   * The synthesizer connected to the sequencer.
   */
  readonly synth: SpessaSynthProcessor;
  /**
   * If the MIDI messages should be sent to an event instead of the synth.
   * This is used by `spessasynth_lib` to pass them over to Web MIDI API.
   *
   * If true, {@link SequencerEvent.midiMessage} will be emitted.
   */
  externalMIDIPlayback: boolean;
  /**
   * If the notes that were playing when the sequencer was paused should be re-triggered.
   * This will re-trigger the notes at the same velocity when unpausing the sequencer.
   *
   * Defaults to true.
   */
  retriggerPausedNotes: boolean;
  /**
   * The current loop count of the sequencer.
   * If set to `Infinity`, it will loop forever.
   * If set to `0`, the loop is disabled.
   *
   * This value will decrease with every loop.
   * Songs of 0.2 seconds or less never loop, and the count stays as it is for the songs after them.
   */
  loopCount: number;
  /**
   * Indicates if the sequencer should skip to the first note on event.
   * Defaults to true.
   */
  skipToFirstNoteOn: boolean;
  /**
   * If the sequencer moves on to the next song in the list when a song ends.
   * When off, every song ends like the only song in a list: the sequencer pauses at its end and calls `songEnded`.
   *
   * Defaults to true.
   */
  autoNextSong: boolean;
  /**
   * Indicates if the sequencer has finished playing the song list.
   */
  isFinished: boolean;
  /**
   * A boolean indicating if the smart preloading should be enabled. It is highly recommended.
   * This causes the sequencer to {@link BasicMIDI.preloadSynth} all the songs when loading them (except for those with embedded sound banks).
   *
   * Defaults to true.
   */
  preload: boolean;
  /**
   * This property can be defined as a function that listens for events.
   * All events are defined in {@link SequencerEvent}.
   *
   * @param event The event that occurred.
   */
  onEventCall?: (event: SequencerEventCallback) => unknown;
  /**
   * Initializes a new sequencer without any songs loaded.
   * @param spessasynthProcessor The synthesizer instance to use with this sequencer.
   */
  constructor(spessasynthProcessor: SpessaSynthProcessor);
  /**
   * The currently loaded MIDI data.
   */
  get midiData(): BasicMIDI | undefined;
  /**
   * The length of the current sequence in seconds.
   */
  get duration(): number;
  /**
   * The current song index in the song list.
   * If shuffle mode is enabled, this is the index of the shuffled song list.
   *
   * This field can be set to trigger a change.
   */
  get songIndex(): number;
  /**
   * The current song index in the song list.
   * If shuffle mode is enabled, this is the index of the shuffled song list.
   *
   * This field can be set to trigger a change.
   */
  set songIndex(value: number);
  /**
   * Controls if the sequencer should shuffle the songs in the song list.
   * If true, the sequencer will play the songs in a random order.
   * Songs are shuffled on a {@link SpessaSynthSequencer.loadNewSongList `loadNewSongList`} call.
   */
  get shuffleMode(): boolean;
  /**
   * Controls if the sequencer should shuffle the songs in the song list.
   * If true, the sequencer will play the songs in a random order.
   * Songs are shuffled on a {@link SpessaSynthSequencer.loadNewSongList `loadNewSongList`}  call.
   */
  set shuffleMode(on: boolean);
  /**
   * The sequencer's playback rate.
   * This is the rate at which the sequencer plays back the MIDI data.
   *
   * This field can be set to trigger a change.
   */
  get playbackRate(): number;
  /**
   * The sequencer's playback rate.
   * This is the rate at which the sequencer plays back the MIDI data.
   *
   * This field can be set to trigger a change.
   * @param value the playback rate to set.
   */
  set playbackRate(value: number);
  /**
   * The current time of the sequencer.
   * This is the time in seconds since the sequencer started playing.
   *
   * This field can be set to trigger a change.
   */
  get currentTime(): number;
  /**
   * The current time of the sequencer.
   * This is the time in seconds since the sequencer started playing.
   *
   * This field can be set to trigger a change.
   * @param time the time to set in seconds.
   */
  set currentTime(time: number);
  /**
   * A boolean indicating if the sequencer is currently paused.
   */
  get paused(): boolean;
  /**
   * Processes all messages at the current time.
   * Call this every rendering quantum to process the sequencer events in real-time.
   *
   * @example
   * ```ts
   * while (filledSamples < sampleCount) {
   *     // Process sequencer
   *     seq.processTick();
   *     // Render
   *     const bufferSize = Math.min(BUFFER_SIZE, sampleCount - filledSamples);
   *     synth.process(outLeft, outRight, filledSamples, bufferSize);
   *     filledSamples += bufferSize;
   * }
   * ```
   */
  processTick(): void;
  /**
   * Starts or resumes the playback of the sequencer.
   * If the sequencer is paused, it will resume from the paused time.
   */
  play(): void;
  /**
   * Pauses the playback.
   */
  pause(): void;
  /**
   * Loads a new song list into the sequencer.
   * @param midiBuffers The list of songs to load.
   */
  loadNewSongList(midiBuffers: BasicMIDI[]): void;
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
export declare class DefaultGSReverb implements GSReverbProcessor {
  /**
   * The longest its output can stay silent with an echo still inside it, in seconds
   * (the synthesizer skips it once its output has been silent for longer, see EffectGate).
   * The pre delay and the delay characters' line: the tanks' paths are shorter.
   */
  static readonly longestSilence: number;
  private readonly sampleRate;
  /**
   * One 32 kHz sample in host samples.
   * @private
   */
  private readonly step;
  private readonly input;
  private readonly preDelayLine;
  private readonly diffuser;
  private readonly left;
  private readonly right;
  /**
   * The signal through the input, the pre delay and the diffuser, a block at a time.
   */
  private readonly block;
  /**
   * The right output's taps, summed (the left's go into `block`).
   */
  private readonly blockRight;
  /**
   * Every line, in `LINES` order, for the taps to read.
   * @private
   */
  private readonly lines;
  private readonly taps;
  private readonly tapDelays;
  /**
   * The line of the delay characters.
   * @private
   */
  private readonly delayLine;
  private readonly dattorro;
  private inputGain;
  private outputGain;
  private preDelaySamples;
  private delayCharacter;
  private panning;
  private delaySamples;
  private delayHalfSamples;
  private delayFeedbackGain;
  /**
   * Constructs a new default GS reverb processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Longer blocks are processed a part at a time.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  private _level;
  get level(): number;
  set level(value: number);
  private _delayFeedback;
  get delayFeedback(): number;
  set delayFeedback(value: number);
  private _character;
  get character(): number;
  set character(value: number);
  private _time;
  get time(): number;
  set time(value: number);
  private _preDelayTime;
  get preDelayTime(): number;
  set preDelayTime(value: number);
  private _preLowpass;
  get preLowpass(): number;
  set preLowpass(value: number);
  /**
   * Process the effect and **adds** it to the output.
   * @param input The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix.
   */
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
  reset(): void;
  getSnapshot(): GSReverbParameter;
  applySnapshot(snapshot: GSReverbParameter): void;
  private clear;
  /**
   * Adds the output taps, read back over the block just written (the lines are long enough for that).
   */
  private addTaps;
  /**
   * The delay characters: one delay line that feeds back.
   * The panning delay takes its left output from the middle of the line, so the repeats alternate.
   */
  private processDelay;
}
/**
 * The default GS Chorus implementation for {@link SpessaSynthProcessor}.
 *
 * It is modeled on the chorus of the Sound Canvas (as Sound Canvas VA runs it): a mono input through a DC blocker
 * and the PRE-LPF into one delay line, read at two places that a triangle LFO moves in opposite directions.
 * The first read is the left output and the feedback, the second one the right output.
 * The reads interpolate linearly between samples, like the Sound Canvas does at 32 kHz.
 *
 * @group Synthesizer.GS Effects
 */
export declare class DefaultGSChorus implements GSChorusProcessor {
  /**
   * The longest its output can stay silent with an echo still inside it, in seconds
   * (the synthesizer skips it once its output has been silent for longer, see EffectGate).
   */
  static readonly longestSilence: number;
  /**
   * One 32 kHz sample in host samples.
   * @private
   */
  private readonly step;
  private readonly input;
  /**
   * The filtered input of a block, so the input stage runs a block per call.
   */
  private readonly block;
  private readonly lfo;
  private readonly delayLine;
  private gain;
  private reverbGain;
  private delayGain;
  private feedbackGain;
  private delaySamples;
  private depthSamples;
  /**
   * The first read of the previous sample, which is what feeds back.
   * @private
   */
  private feedbackSample;
  /**
   * Constructs a new default GS chorus processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Longer blocks are processed a part at a time.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  private _level;
  get level(): number;
  set level(value: number);
  private _sendLevelToReverb;
  get sendLevelToReverb(): number;
  set sendLevelToReverb(value: number);
  private _sendLevelToDelay;
  get sendLevelToDelay(): number;
  set sendLevelToDelay(value: number);
  private _preLowpass;
  get preLowpass(): number;
  set preLowpass(value: number);
  private _depth;
  get depth(): number;
  set depth(value: number);
  private _delay;
  get delay(): number;
  set delay(value: number);
  private _feedback;
  get feedback(): number;
  set feedback(value: number);
  private _rate;
  get rate(): number;
  set rate(value: number);
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, outputDelay: Float32Array, startIndex: number, sampleCount: number): void;
  reset(): void;
  getSnapshot(): GSChorusParameter;
  applySnapshot(snapshot: GSChorusParameter): void;
}
/**
 * The default GS Delay implementation for {@link SpessaSynthProcessor}.
 *
 * It is modeled on the delay of the Sound Canvas (as Sound Canvas VA runs it): a mono input through a DC blocker
 * and the PRE-LPF into one delay line with three taps.
 * ```
 * input --> (+) --> delay line --+-- center --> L and R
 *            ^                   +-- left ----> L
 *            |                   +-- right ---> R
 *            +---- x feedback <-- center (previous sample)
 * ```
 * The center always feeds back, at the center time, even with LEVEL CENTER at 0 (hardware and SC-VA agree).
 * The left and right taps follow the center time through their ratios.
 * The send to reverb takes the three taps (the center once) before LEVEL, so it works even at LEVEL 0.
 *
 * @group Synthesizer.GS Effects
 */
export declare class DefaultGSDelay implements GSDelayProcessor {
  /**
   * The longest its output can stay silent with an echo still inside it, in seconds
   * (the synthesizer skips it once its output has been silent for longer, see EffectGate).
   */
  static readonly longestSilence: number;
  private readonly sampleRate;
  private readonly input;
  /**
   * The filtered input of a block, so the input stage runs a block per call.
   */
  private readonly block;
  private readonly delayLine;
  private gain;
  private reverbGain;
  private feedbackGain;
  private delayCenterMs;
  private delayCenter;
  private delayLeft;
  private delayRight;
  private gainCenter;
  private gainLeft;
  private gainRight;
  /**
   * The center tap of the previous sample, which is what feeds back.
   * @private
   */
  private feedbackSample;
  /**
   * Constructs a new default GS delay processor.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Longer blocks are processed a part at a time.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  private _level;
  get level(): number;
  set level(value: number);
  private _sendLevelToReverb;
  get sendLevelToReverb(): number;
  set sendLevelToReverb(value: number);
  private _levelCenter;
  get levelCenter(): number;
  set levelCenter(value: number);
  private _preLowpass;
  get preLowpass(): number;
  set preLowpass(value: number);
  private _feedback;
  get feedback(): number;
  set feedback(value: number);
  private _levelRight;
  get levelRight(): number;
  set levelRight(value: number);
  private _timeCenter;
  get timeCenter(): number;
  set timeCenter(value: number);
  private _levelLeft;
  get levelLeft(): number;
  set levelLeft(value: number);
  private _timeRatioRight;
  get timeRatioRight(): number;
  set timeRatioRight(value: number);
  private _timeRatioLeft;
  get timeRatioLeft(): number;
  set timeRatioLeft(value: number);
  /**
   * Process the effect and ADDS it to the output.
   * @param input The input buffer to process. It always starts at index 0.
   * @param outputLeft The left output buffer.
   * @param outputRight The right output buffer.
   * @param outputReverb The mono input for reverb. It always starts at index 0.
   * @param startIndex The index to start mixing at into the output buffers.
   * @param sampleCount The amount of samples to mix.
   */
  process(input: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, startIndex: number, sampleCount: number): void;
  reset(): void;
  getSnapshot(): GSDelayParameter;
  applySnapshot(snapshot: GSDelayParameter): void;
  private clear;
  private updateDelayTimes;
}
/**
 * The default GS Equalizer implementation for {@link SpessaSynthProcessor}.
 *
 * @group Synthesizer.GS Effects
 */
export declare class DefaultGSEqualizer implements GSEqualizerProcessor {
  /**
   * The longest its output can stay silent with sound still inside it (no delays, so 0), in seconds
   * (the synthesizer skips it once its output has been silent for longer, see EffectGate).
   */
  static readonly longestSilence = 0;
  private readonly sampleRate;
  private lowB0;
  private lowB1;
  private lowA1;
  private highB0;
  private highB1;
  private highA1;
  private lowZL;
  private lowZR;
  private highZL;
  private highZR;
  /**
   * Constructs a new default GS equalizer processor.
   * @param sampleRate The sample rate, in Hertz.
   */
  constructor(sampleRate: number);
  private _lowFrequency;
  get lowFrequency(): number;
  set lowFrequency(value: number);
  private _lowGain;
  get lowGain(): number;
  set lowGain(value: number);
  private _highFrequency;
  get highFrequency(): number;
  set highFrequency(value: number);
  private _highGain;
  get highGain(): number;
  set highGain(value: number);
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, startIndex: number, sampleCount: number): void;
  reset(): void;
  getSnapshot(): GSEqualizerParameter;
  applySnapshot(snapshot: GSEqualizerParameter): void;
  private getBand;
  private updateLow;
  private updateHigh;
}
/**
 * The default implementation for {@link GSInsertionBlock}.
 *
 * @group Synthesizer.GS Effects
 * @sealed
 */
export declare class DefaultGSInsertion implements GSInsertionBlock {
  sendLevelToReverb: number;
  sendLevelToChorus: number;
  sendLevelToDelay: number;
  sendEQSwitch: boolean;
  controlSource1: number;
  controlDepth1: number;
  controlSource2: number;
  controlDepth2: number;
  /**
   * The last controller values of both control sources (signed, pitch bend is centered).
   */
  private readonly controlValues;
  /**
   * The list of effects available in this block.
   * Effect type: processor.
   */
  private readonly effectMap;
  /**
   * The processor used when the requested type is not available.
   */
  private readonly fallbackProcessor;
  /**
   * The currently used processor.
   */
  private processor;
  /**
   * The requested EFX type.
   */
  private type;
  /**
   * The parameters set since the last type change.
   * 255 means the parameter uses the type default.
   */
  private readonly params;
  /**
   * The left output of the processor.
   */
  private readonly outputLeft;
  /**
   * The right output of the processor.
   */
  private readonly outputRight;
  /**
   * Constructs a new default GS insertion block.
   * @param sampleRate The sample rate, in Hertz.
   * @param maxBufferSize The maximum buffer size the synthesizer can render at once.
   * Processing more samples than this is not supported and produces undefined output.
   */
  constructor(sampleRate: number, maxBufferSize: number);
  setType(type: number): void;
  getType(): number;
  reset(): void;
  setControllerValue(source: number, value: number): void;
  setParameter(param: number, value: number): void;
  process(inputLeft: Float32Array, inputRight: Float32Array, outputLeft: Float32Array, outputRight: Float32Array, outputReverb: Float32Array, outputChorus: Float32Array, outputDelay: Float32Array, startIndex: number, sampleCount: number): void;
  getSnapshot(): GSInsertionBlockSnapshot;
  applySnapshot(snapshot: GSInsertionBlockSnapshot): void;
  /**
   * Sends the offsets of both control sources to the processor.
   */
  private updateControl;
}
/**
 * Synthesizer's default voice cap.
 *
 * @group Synthesizer.Constants
 */
export declare const VOICE_CAP = 350;
/**
 * Default MIDI drum channel number, 0 based index.
 *
 * @group Synthesizer.Constants
 */
export declare const MIDI_DRUM_CHANNEL = 9;
/**
 * Default bank select and SysEx mode.
 *
 * @group Synthesizer.Constants
 */
export declare const DEFAULT_SYNTH_MODE: MIDISystem;
/**
 * This gain factor ensures that spessasynth doesn't stay too loud.
 * You can set the `gain` system parameter to an inverse of it to negate the effect.
 *
 * @group Synthesizer.Constants
 */
export declare const SPESSASYNTH_GAIN_FACTOR = 0.6;
/**
 * The default buffer size for the synthesizer.
 *
 * @group Synthesizer.Constants
 */
export declare const SPESSA_BUFSIZE = 128;
/**
 * An array with the default MIDI controller values.
 * Note that these are 14-bit, requiring a 7-bit shift to the right for 7-bit values!
 *
 * @group Synthesizer.Constants
 */
export declare const DEFAULT_MIDI_CONTROLLERS: Readonly<Int16Array>;
/**
 * Default reverb level for each drum instrument.
 *
 * @group Synthesizer.Drum Sets
 */
export declare const DEFAULT_DRUM_REVERB: Int8Array<ArrayBuffer>;
/**
 * The default clone options, matching {@link BasicSoundBank.clonePreset} and the other clone methods:
 * every element with a name already in the bank is reused, and the copies are added to the bank.
 *
 * @group Sound Banks
 */
export declare const DEFAULT_SOUND_BANK_CLONE_OPTIONS: SoundBankCloneOptions;
/**
 * Clones presets, instruments, samples and custom curves into a sound bank, as one session.
 * Elements copied once in a session are reused when something else in the session uses them again,
 * so an instrument used by two cloned presets is only copied once.
 * Stereo pairs are always cloned together. Custom curves used by modulators are cloned like samples.
 *
 * > **Tip**
 * >
 * > With `addToBank: false`, nothing is added to the bank. The new elements are listed in {@link created},
 * > in an order they can be added in (curves and samples first, then instruments, then presets).
 * > Their zones still link to the children they use, like {@link BasicInstrument.createZone} does,
 * > so a reused child in the bank counts them as users.
 *
 * @group Sound Banks
 */
export declare class SoundBankCloner {
  /**
   * The new elements this session made, in the order they were made. Reused elements are not listed.
   */
  readonly created: {
    customCurves: CustomCurve[];
    samples: BasicSample[];
    instruments: BasicInstrument[];
    presets: BasicPreset[];
  };
  /**
   * The bank the elements are cloned into.
   */
  readonly bank: BasicSoundBank;
  /**
   * The options of this session.
   */
  readonly options: SoundBankCloneOptions;
  private readonly sampleClones;
  private readonly curveClones;
  private readonly instrumentClones;
  /**
   * The names in the bank and the ones this session gave out, by element kind, built on first use.
   * A name changed or added in the bank from outside between two clone calls of one session is not seen,
   * The worst case is a repeated name, which banks allow
   */
  private readonly takenNames;
  /**
   * Creates a new clone session.
   * @param bank The bank to clone elements into.
   * @param options The options for this session.
   */
  constructor(bank: BasicSoundBank, options?: Partial<SoundBankCloneOptions>);
  private get ownReuse();
  /**
   * Gets the clone this session made of an element.
   * @param source The sample or instrument that was cloned.
   * @returns The clone, or undefined if the session has not cloned the element.
   */
  getClone(source: BasicSample): BasicSample | undefined;
  /**
   * Gets the clone this session made of an element.
   * @param source The sample or instrument that was cloned.
   * @returns The clone, or undefined if the session has not cloned the element.
   */
  getClone(source: BasicInstrument): BasicInstrument | undefined;
  /**
   * Gets the clone this session made of an element.
   * @param source The curve that was cloned.
   * @returns The clone, or undefined if the session has not cloned the element.
   */
  getClone(source: CustomCurve): CustomCurve | undefined;
  /**
   * Clones a custom curve.
   * @param curve The curve to clone.
   * @returns The clone, or the existing curve with the same name if it is reused.
   */
  cloneCustomCurve(curve: CustomCurve): CustomCurve;
  /**
   * Clones a sample and its stereo partner.
   * The data is shared with the original, not copied.
   * @param sample The sample to clone.
   * @returns The clone, or the existing sample with the same name if it is reused.
   */
  cloneSample(sample: BasicSample): BasicSample;
  /**
   * Clones an instrument and the samples it uses.
   * @param instrument The instrument to clone.
   * @returns The clone, or the existing instrument with the same name if it is reused.
   */
  cloneInstrument(instrument: BasicInstrument): BasicInstrument;
  /**
   * Clones a preset and the instruments and samples it uses.
   * @param preset The preset to clone.
   * @returns The clone, or the existing preset with the same name if it is reused.
   */
  clonePreset(preset: BasicPreset): BasicPreset;
  private copyInstrument;
  private copySample;
  private copyCurve;
  /**
   * Finds the element to use instead of a copy, if the options allow one.
   * The lists are searched in order, without joining them, as this runs for every cloned element.
   */
  private findReused;
  private getFreeName;
}
/**
 * The default options for loading a sound bank: full loading with copied sample data.
 *
 * @group Sound Banks
 */
export declare const DEFAULT_SOUND_BANK_LOAD_OPTIONS: SoundBankLoadOptions;
/**
 * A helper class for loading sound bank files as {@link BasicSoundBank} instances.
 *
 * @group Sound Banks
 */
export declare class SoundBankLoader {
  /**
   * Loads a sound bank from a file buffer.
   *
   * Currently supported formats are:
   *
   * - SoundFont2 - With optional SpessaSynth extensions.
   * - SoundFont3 - Like SoundFont2 but also allows Ogg Vorbis-compressed samples.
   * - DownLoadable Sounds.
   * - SpessaSynth SFe.
   *
   * @param buffer The binary file buffer to load.
   * @param options Options for loading the sample data.
   * @returns The loaded sound bank.
   */
  static fromArrayBuffer(buffer: ArrayBuffer, options?: Partial<SoundBankLoadOptions>): BasicSoundBank;
}
export { audio_files_d_exports as AudioFiles, type ChannelDrumModification, type ChannelGenerators, type ChannelMIDIParameter, type ChannelModification, type ChannelSnapshot, type ChannelSystemParameter, type ClearableParameter, type ControllerMatrixSnapshot, type CustomCurvePoint, type CustomCurveUser, type FourCC, type GenericRIFFFourCC, type GlobalMIDIParameter, type GlobalSystemParameter, type LinkableZoneChild, type MIDIController, type MIDIMessageType, type ModifyMIDIOptions, type SynthesizerSnapshot, type UserDrumModification, type WAVFourCC };
//# sourceMappingURL=index.d.ts.map