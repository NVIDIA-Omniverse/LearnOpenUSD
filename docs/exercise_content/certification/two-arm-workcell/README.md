# Two-arm workcell

Unzip the folder before opening any of its files. Start with cell.usda. All four layers are plain text and can be read in a text editor. The practice files and inspection script use the Apache License 2.0, as in Learn OpenUSD.

## Associate walkthrough

1. Sketch a dependency diagram. cell.usda places the same arm twice. arm.usda exposes the arm's inspection fields, sublayers the motion, and points to a geometry payload. Which layers would the layout, motion, and modeling teams own?
2. Before opening the scene, predict the inspection finish for each arm. The source supplies gray. The cell authors blue on ArmA. Write down which layer a technician would change to affect both placements and which local value would persist.
3. The plate is one stage unit wide, the stage declares one meter per unit, and the recipient uses millimeters. Specify an acceptance check in the recipient and the expected width.
4. A viewer opens a cell without loading payloads. Predict whether it can read ArmA's serial number and select its mesh. Compare your answers with the layer contents.

The finish field is an inspection label. To inspect the rendered appearance, follow the mesh's material binding to its shader.

## Professional walkthrough

Open cell.usda in usdview. To print the baseline, run `python inspect_cell.py` in an environment with the OpenUSD Python bindings. The script reads the scene, tries a temporary session edit and clears it. It never saves the layers. Make a working copy before the editing exercises.

1. At time code 12, compare the rotation on each Tool prim. Prove the difference by inspecting the reference offset and the samples in motion.usda.
2. Trace the finish values to their contributing layers. Remove the local finish in a working copy, reopen it, and predict the result. Keep a before/after record.
3. Resolve ArmA's plate material. Replace its shader's constant diffuse color with a reader for displayColor, then change the primvar and inspect the result in a renderer that supports this network.
4. Put your copy in another directory, open it in a fresh process, and rerun the report. Temporarily rename geometry.usda to reproduce a missing dependency, record the path that fails, and restore it.

## Inspect the worked solution

- Find `UsdGeom.Mesh.ValidateTopology` in `inspect_cell.py`. It takes the face vertex indices, face vertex counts and point count, and returns a Boolean and a diagnostic. In a copy of `geometry.usda`, change the last index to 4. Rerun the script and explain why four points have a maximum index of 3. This check does not test winding, self-intersections or primvar sizes.
- Find `GetSessionLayer()` and `Usd.EditContext`. Predict ArmB's rotation after replacing its 12-frame delay with 6 frames. At time 12 the tool reads source time 6, one quarter of the way from 0 to 90 degrees. The script reports 22.5 degrees. ArmA still reads 45 degrees.
- Compare the dirty flags and read ArmB again after clearing the temporary session. Leaving the edit context restores the previous edit target. Clearing the fresh session removes the override and restores 0 degrees. In a shared session, remove only your own edit.
- Compare the source files before and after the run. They should be byte-for-byte identical.

## Baseline for the original files

| Observation | Expected result |
| --- | --- |
| ArmA / ArmB inspection finish | blue / gray |
| ArmA / ArmB Tool angle at time 12 | 45 / 0 degrees, with default linear interpolation |
| ArmA plate points and local extent | 4 points, (0,0,0) through (1,0.5,0) |
| ArmA plate material | /Cell/ArmA/Looks/Coating |
| Unloaded stage | ArmA and its inspection fields are available. The Plate prim appears when its payload is loaded. |
| Plate width at time 0 | 1 m or 1,000 mm |
