---
tags:
  - SolidWorks
  - VBA
  - Automation
  - Drafting
---
# Create Drawing Sets (Single & Batch)

!!! tip "Summary"
    Developed a custom SolidWorks macro to automate the repetitive setup of manufacturing and flat pattern drawings for sheet metal parts. This solution condensed an 8-step manual setup into a 3-step automated workflow, reducing a 30-second manual process to just 5 seconds per part. Building on this core logic, a batch-processing feature was added to read a CSV BOM export and automatically generate drawing sets for entire assemblies unattended, eliminating up to 50 minutes of manual setup for large prototype designs.

## The Problem
Every sheet metal part that gets designed needs a manufacturing drawing and a flat pattern drawing. A manufacturing drawing requires the standard third-angle projection views, plus an isometric view. Flat pattern drawings only require a single view showing the part's flat pattern. Both drawing templates are set up with predefined empty view boxes that models can be inserted into for ease of setup. The process for creating and setting up both of these drawings (not including dimensions and detailing) is as follows:

1. Click "New Drawing" and select a template.
2. Right-click in an empty view box, select "Insert Part".
3. Select a model, click "OK".
4. Save file into vault.
5. Click "New Drawing" again, and select the other template.
6. Right-click in an empty view box, select "Insert Part".
7. Select a model, click "OK".
8. Save file into vault.
9. Begin detailing prints.

For one part number, this process is tedious but manageable at around 30 seconds of clicking. However, when a new prototype design is complete, there are sometimes upwards of 100 drawings that need to be created. That's 50 minutes of just creating and saving drawings before any detailing or engineering work can begin. 

## Ideation & Trade-offs
SolidWorks does not have a method of creating multiple drawings at a time by default. The only way to automate this was by creating a macro that uses the built-in API to fully automate the workflow. 

## Phase 1: Core Implementation
For this macro to work effectively it had to meet these requirements:

1. Use company-specified drawing templates as defined without modifying the form in any way.
2. Save new drawings using company file-naming schemes.
3. Be intelligent enough to recognize that the same part number is used for parts and assemblies when the assembly is made of metal + press-in hardware. 
4. If an assembly file exists, use it for the manufacturing drawing instead of the part, and only the part file for the flat pattern.
5. Simulate creating a flat pattern configuration if one did not exist in the model.

Initial iterations of the code were promising, but correctly inserting the views proved challenging. It failed to insert any view to the flat pattern because in some cases that configuration didn't exist. The same front view was inserted into all view boxes in the manufacturing print rather than the correct front, top, side, and isometric view. The flat pattern issue was solved by adding logic to create a flat pattern configuration in the model if it didn't already exist. The solution to the manufacturing print views was a little more interesting. Rather than use the predefined views and insert the model into them, the logic was changed to find the original "parent" view box, delete it, create a brand new "parent" view box, and then create projected views from there.

Once the bugs were worked out and the macro functioned as intended, the new process to create a set of drawings for one part became:

1. Open part or assembly model.
2. Run macro.
3. Begin detailing prints. 

In about 5 seconds, two drawings are created using the correct drawing templates, the predefined views are populated, and the files are saved using the file name of the model used (+ "Flat" if it's a flat pattern drawing). The drawings are then kept open so the detailing work can begin. 

## Phase 2: Scaling to Batch Processing
Using the core logic that creates a drawing for one part number, a second macro was created to bulk process a list of part numbers. In addition to the original requirements, this macro needed to:

1. Read a list of parts from a .CSV file so users can copy the part numbers generated from exporting a BOM from SolidWorks.
2. Create a sample .CSV file if the macro did not find one on the user's desktop. 
3. Save and close the drawings as they are created to keep system memory use low and not crash SolidWorks.

With this macro, I can feed in a list of part numbers, step away, and return to find dozens of drawings created, saved, and ready for detailing.

## Final Results & Impact

- **Time Savings (Single):** Reduced drawing setup time from 30 seconds to approximately 5 seconds per part, and streamlined the workflow from an 8-step manual process to a 3-step automated solution.
- **Time Savings (Batch):** Eliminated up to 50 minutes of manual setup for large prototype designs by allowing the macro to read a BOM CSV export and bulk-process 100+ drawings completely unattended.
- **Qualitative:** Standardized drawing outputs, eliminated file-naming inconsistencies, conserved system memory by auto-closing files during bulk processing, and allowed engineers to focus entirely on detailing rather than boilerplate setup.

*[API]: Application Programming Interface
*[BOM]: Bill of Materials
*[VBA]: Visual Basic for Applications
