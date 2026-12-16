---
tags:
  - SolidWorks
  - VBA
  - Automation
  - BOM Management
---
# Unnamed Parts Finder

!!! tip "Summary"
    To address the error-prone and time-consuming process of manually tracking unnamed "concept" parts in large assemblies, I developed a SolidWorks macro to automatically find and export all unnamed parts across all assembly levels. This automation reduced the time required to find unnamed parts from 5-10+ minutes per iteration down to 3-5 seconds, significantly accelerating the design release process and minimizing BOM errors.

## The Problem
Rapid development of a design creates many "concept" parts that may or may not be assigned a part number for use in the finished product. Tracking every unnamed concept part becomes difficult in larger assemblies when they exist at varying levels in the top-level assembly.

## Ideation & Trade-offs
It's crucial that every released part is assigned a proper part number so the final BOM only has parts that need to be ordered. One way to look for these parts is to generate a BOM at the top level, export it to Excel, and filter the results. However, large assemblies regularly contain over 200 unique parts just at the top level, with sub-assemblies pushing that number above 300. Simply exporting a BOM runs the risk of accidentally choosing options that don't include all parts at all levels (top-level only) or missing files due to the sheer volume of parts. That process usually looks like this:

1. Open top-level assembly model or assembly drawing.
2. Insert > Table > BOM.
3. Choose "Indented, Detailed Numbering" as the BOM format.
4. Right-click BOM, "Save As", choose file type (.CSV or .xlsx), name file, and save.
5. Open BOM, format, and sort data.
6. Search for parts that don't follow the company part numbering scheme.
7. Rename parts and repeat the process to verify all parts have been assigned a part number.

During testing I found that this method took about 45 seconds to get through step 4. Then the BOM had to be manually filtered down from there, adding another 5-10 minutes of formatting and filtering. Automating this process with a macro that iterates through every part at every level of an assembly would speed this process up significantly.

## Implementation & Troubleshooting
For this macro to work effectively it had to meet these requirements:

1. Find parts that don't match the given part numbering scheme. In my case, this was any part that didn't start with a number.
2. Find these parts at *all* levels of an assembly, down to the lowest level sub-assembly.
3. Export *only* the parts found to a .CSV file.
4. Provide an option to the user to search only at the top level or dig through all levels.
5. Have built-in error handling in case a user ran the macro on just a part file or had the .CSV file open preventing writes to it.
6. Only grab unique parts and list them one time.

While parsing an assembly should be straightforward, SolidWorks has a few quirks. For instance, "lightweight" components aren't loaded into memory the same way "resolved" parts are, causing them to be missed during initial tests along with sub-components not at the top level. SolidWorks also invisibly appends configuration names to parts, meaning I couldn't just read the filename from the feature tree. To bypass this, I updated the logic to extract the filename directly from the raw Windows file path. Additionally, the standard API call `GetParent()` fails on parts within component patterns or mirror features, causing the macro to error out instead of ignoring duplicates. The logic was changed to instead walk down the model tree part by part, expanding folders as it went, and noting down the parts found in each folder. The new logic doesn't care what parent assembly a part belongs to, it just recognizes that it exists and adds it to the list.

With the macro correctly reading files at all levels of an assembly, the new process for finding unnamed parts became:

1. Open top-level assembly.
2. Run macro. Choose depth of search (top level or all levels).
3. Use generated list of parts to find them in the model to remove or assign a proper part number. 

At its core, all the macro really does is read filenames and export the list to a .CSV file, making it incredibly fast. The assembly model it was tested on has close to 200 line items at the top level (not including sub-components), and it only took 3-5 seconds to generate a list. If parts are missed during the rename process, the macro can simply be run again and it will overwrite the existing .CSV file with a new list, providing a fresh look for each iteration.

## Final Results & Impact

- **Time Savings:** Reduced the time required to find unnamed parts from 5-10+ minutes per assembly to just 3-5 seconds.
- **Improved Accuracy:** Automated parsing across all assembly levels ensures that unnamed parts hidden in sub-components or missing from top-level BOMs are correctly identified.
- **Simplified Workflow:** Replaced a tedious 7-step manual BOM export and filtering process with a fast, 3-step automated solution.
- **Robust Design:** Successfully navigated SolidWorks API quirks related to lightweight components and pattern features, ensuring reliable performance even on large assemblies with over 300 parts.

*[API]: Application Programming Interface
*[BOM]: Bill of Materials
*[VBA]: Visual Basic for Applications
