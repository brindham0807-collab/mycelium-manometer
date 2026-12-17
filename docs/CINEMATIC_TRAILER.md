# Cinematic trailer · production record

The official cinematic release presents *Mycelium Manometer: Equilibrium* as a ten-scene, 100-second game story. Its scientific values and gameplay moments follow the approved scenario witnesses. This cinematic is a separate media production; it does not alter the browser game or add a trailer runtime dependency.

## Public release

- [Subtitled 4K60 trailer](https://github.com/reena32/mycelium-manometer/releases/download/cinematic-trailer-v1.0/Mycelium-Manometer-Equilibrium-Cinematic-Subtitled-4K60.mp4)
- [Cinematic Trailer v1.0 release](https://github.com/reena32/mycelium-manometer/releases/tag/cinematic-trailer-v1.0)

The subtitled print is 3840 × 2160 at 60 progressive frames per second, encoded as H.264 High, Rec.709 SDR, with AAC audio at 48 kHz. The runtime is exactly 100 seconds (6,000 video frames). The final subtitle timing is embedded in the subtitled print.

## Production verification

The separate production workspace produced clean 4K60, subtitled 4K60, and 1080p60 H.264 prints plus a 24-bit, 48 kHz stereo WAV master. The published README links the official subtitled 4K60 asset. These large source renders and intermediate masters are kept outside this game repository.

The local production audit verified:

- 6,000 consecutive presentation timestamps at exact 60 fps and a 100.000-second duration for each completed MP4 print.
- Audio timing at 26 approved scenario anchors, with a measured worst offset of zero samples against the master.
- All 26 subtitle cues visible within the designated subtitle region of the subtitled print.
- Ten matched native-resolution output frames at 48.50–51.01 dB luma PSNR and 0.99110–0.99439 SSIM against their rendered references.
- Chromium playback, seeking at five timeline positions, and forward playback for all three prints.
- SHA-256 verification of the delivery manifest and the previously protected game/release assets. The original game ZIP checksum remained unchanged.

The game and trailer regression run passed 206 tests: 143 game tests and 63 trailer/audio tests, with zero failures or skips. The production trailer tests do not replace the game test suite.

## Limits

The verified browser playback used headless desktop Chromium only. Other browsers, hardware decoders, calibrated monitors, and physical speaker/headphone listening were not independently evaluated. The render took 28.6 minutes wall time, above the earlier 9–18 minute estimate. A ProRes archive export was attempted but not delivered after the bundled FFmpeg terminated during a full-length encode. No additional gameplay or pressure rules were introduced for the cinematic.
