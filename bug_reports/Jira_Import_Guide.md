# Jira Defect CSV Import Guide

**CSV File:** `bug_reports/Bug_Reports.csv`  

---

## Step-by-Step Instructions to Import Defects into Jira

1. Log into your Jira Software workspace (e.g. `your-domain.atlassian.net`).
2. Click the **Settings** gear icon (top right) -> select **System**.
3. Under the **IMPORT AND EXPORT** section in the left sidebar, click **External System Import**.
4. Select **CSV** from the available import options.
5. Click **Choose File** and select `bug_reports/Bug_Reports.csv`.
6. Leave **Use an existing configuration file** unchecked (unless you have a pre-saved Jira field mapping file).
7. Click **Next**.
8. Select your target Jira **Project** (e.g. `ParaBank Quality Assurance`).
9. Map the CSV fields to corresponding Jira fields:
   - `Issue Key` -> Issue Key
   - `Summary` -> Summary
   - `Issue Type` -> Issue Type
   - `Status` -> Status
   - `Priority` -> Priority
   - `Component` -> Component/s
   - `Description` -> Description
10. Click **Next** -> Click **Begin Import**.
11. Once the import completes, click **Check Created Issues** to view all 6 logged defects populated in your Jira backlog / Kanban board!
