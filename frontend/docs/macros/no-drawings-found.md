---
tags:
  - SolidWorks
  - VBA
  - Automation
  - PDM
---
# No Drawings Found

!!! tip "Summary"
    Verifying that every part in a large assembly has an associated drawing before purchasing was a highly time-consuming manual process. I developed a macro that automatically scans the local directory for missing drawings and outputs a concise CSV list, saving hours of manual checking per project and eliminating missing drawing errors.

## The Problem
At the end of a design cycle, every part requires a corresponding drawing for the purchasing department to generate accurate quotes. Verifying that every part in the BOM has a drawing when there are hundreds of parts can be very time-consuming.

## Ideation & Trade-offs
One way to verify each part has a drawing is to manually search every part number and see if a part and drawing file show up, but only one number can be searched at a time. An alternative is to use the "Export List" function in the PDM vault check-in/check-out menu and sort by part number. Since PDM gives you the option to check out associated drawings at the same time, you can scroll through the list and visually confirm a drawing exists. While this approach is slightly better because it consolidates the data, you still have to sift through a massive Excel file or write custom formulas. 
 
## Implementation & Troubleshooting
For this macro to be effective, it needed to:

1. Search the vault for every unique part number, at all levels, in a given assembly.
2. Only return unique part numbers once.
3. Be smart enough to recognize that a part and an assembly can share a part number, and that the drawing would be made with the assembly file.
4. Search for manufacturing and flat pattern drawings. 
5. Output a list of part numbers with no drawing associated with it to a .CSV file.

Initially, I attempted to connect the macro directly to the PDM database to also track file release states. I found that processing the local cached files was a much faster and more robust solution than relying on the database. Since PDM works by downloading a copy of a file you wish to edit to your local drive, as long as I "got latest version" of the entire assembly I wanted to check, the macro worked perfectly. All of the files now technically existed on my computer, so instead of building complex logic around the PDM database, the macro simply processes the local Windows directory, keeping the codebase clean and reliable. 

## Final Results & Impact
The macro successfully automated a tedious manual verification step, providing an immediate output of missing documentation.

- **Time Savings:** Eliminated hours of manual vault searching and Excel sorting for every large project release.
- **Improved Accuracy:** Prevented missing drawing errors that would otherwise delay purchasing and manufacturing quoting.
- **Qualitative Impact:** Significantly reduced fatigue and frustration for engineers by replacing repetitive visual checks with an automated CSV report.

*[BOM]: Bill of Materials
*[PDM]: Product Data Management
