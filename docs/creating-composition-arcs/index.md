# Creating Composition Arcs

This module, *Creating Composition Arcs,* is designed to equip you with the knowledge and skills necessary to effectively use OpenUSD’s {term}`composition arcs <Composition Arcs>` to create and manage complex 3D scenes. You’ll learn how to leverage various {term}`composition <Composition>` techniques to build flexible and efficient USD workflows, improving interoperability between different 3D applications and formats.

Throughout this module, you’ll explore the fundamental concepts of USD composition, including {term}`layers <Layer>`, {term}`sublayers <Sublayer>`, {term}`references <Reference>`, {term}`payloads <Payload>`, {term}`variant sets <Variant Set>`, {term}`inherits <Inherit>`, {term}`specializes <Specialize>` and {term}`relocates <Relocate>`. You’ll engage in hands‑on exercises using usdview and Python scripting to create, manipulate and analyze USD scenes, gaining practical experience in applying these concepts to real-world scenarios.

This module is designed for those with experience in 3D graphics and OpenUSD, providing you with the knowledge and skills to effectively use OpenUSD in your workflows. We encourage you to actively participate in the exercises to enhance your learning experience.

## Learning Objectives

By the end of this module, you’ll be able to:

- Implement layers and sublayers to organize and structure USD scene data effectively.
- Create and manage references and payloads to build modular and efficient USD scenes.
- Apply proper encapsulation techniques.
- Design and implement variant sets to create flexible {term}`asset <Asset>` variations within USD scenes.
- Utilize inherits and specializes arcs to create hierarchical relationships and optimize scene composition.
- Author relocates to rename and reparent prims introduced through composition without editing the source asset.
- Apply {term}`LIVERPS strength ordering <LIVERPS Strength Ordering>` rules to predict and control USD composition results.
- Debug and troubleshoot complex USD compositions using usdview and Python.

## Module Outline

This module contains the following lessons:

:::{toctree}
:maxdepth: 1
Overview <self>
Setup <setup>
prim-composition
sublayers/index
references-payloads/index
encapsulation/index
variant-sets/index
inherits-specializes/index
relocates/index
strength-ordering/index
inspect-population
:::

## Prerequisites

Completion of all lessons in:

- [Setting the Stage](../stage-setting/index.md)
- [Scene Description Blueprints](../scene-description-blueprints/index.md)
- [Composition Basics](../composition-basics/index.md)
- [Beyond Basics](../beyond-basics/index.md)

An understanding of fundamental programming concepts in Python such as functions, loops, dictionaries and arrays and Python related libraries. Understanding of OpenUSD concepts and basic OpenUSD APIs.

## Tools, Libraries and Frameworks Used

OpenUSD
