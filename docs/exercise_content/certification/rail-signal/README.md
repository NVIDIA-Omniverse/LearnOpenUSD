# Independent practice with rail signals

Run `python make_yard.py` from a writable directory. Each run creates a new folder and prints the path of the stage. The two signals share one asset. The yard uses millimeters and Z up. Treat the generated files as read-only inputs.

## Attempt the tasks before opening the checks

Use a new copy of the yard for each attempt. Record a prediction and a command, inspection result or short script for each task. Leave a task blank if you cannot support the result with the allowed sources.

1. Open only the West branch. In a second stage defer all payloads, then load East. Record which roots and signs exist after each step. Find the layer that introduces West's reference.
2. Report the sample time, next flash and voltage on both signals. Explain which quantities changed.
3. Validate the sign's topology. Find and repair the incorrect local extent in a stronger layer. Give the physical height and the direction of the vertical axis after conversion to glTF.
4. Prepare a new directory with `parts` renamed to `equipment`. Rewrite both references and the calibration path using one callback. Keep the notes path unchanged. Verify the recipient reads all files from the delivery.
5. Deliver both lens options. Switch only West to green, verify each signal's color, then discard the change. Prove the source files are unchanged.

## Record your attempt

Choose one source rule before starting. Use no reading material, the course alone, or the course plus its linked readings and one additional technical link from each reading. Keep the same rule for all five tasks. Stop the timer before consulting the checks.

| Task | Prediction and evidence | Correct, incorrect or blank | Minutes | External lookups | Reading that would resolve a blank |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

Count a task as correct only when all of its checks pass. Total the correct tasks, blanks, elapsed time and external lookups. For each blank, locate the relevant lesson and record what evidence you still need. For a group pilot, use fresh assets or changed values for repeat participants, compare experience levels separately and collect results before showing any answer choices. This is a practice exercise with no certification passing score.

## Checks for after the attempt

1. A West-only mask with payloads loaded includes West and its Sign and excludes East. With payloads deferred, both roots exist and neither Sign does. Loading East adds only East's Sign. The reference on West is authored in `yard.usda`.
2. East has sample time 5, next flash 9 and voltage 24. West has sample time 13, next flash 21 and voltage 24. The layer offset maps both sample times and timecode values.
3. The indices are valid. The sign reaches 1500 mm along local Z. Its stale maximum is 1000. Check a repaired maximum of `(400, 0, 1500)` and a converted height of 1.5 m along +Y.
4. Verify that both signs compose, the calibration reads revision 7 and `./notes.txt` still resolves. Try reopening with only the delivery directory available.
5. West can turn green while East stays amber. After discarding the selection both read amber. Compare the original files byte for byte.
