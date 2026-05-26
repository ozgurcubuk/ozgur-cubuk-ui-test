---
name: playwright-data-driven
# Skill for Microsoft Playwright data-driven testing methodology
# See agent-customization SKILL.md for template and principles

description: |
  Use when: you want to create, review, or refactor Playwright tests that follow a data-driven testing methodology. Triggers on keywords like "data-driven", "parameterized", "test matrix", "test with multiple data sets", or "Playwright data table".
  This skill guides the agent to:
    - Identify test cases that can be parameterized
    - Structure Playwright tests to use test.each or similar constructs
    - Separate test data from test logic
    - Validate that all data permutations are covered
    - Recommend best practices for maintainability and reporting
    - Check for anti-patterns (hardcoded values, duplicated logic)

---

# Playwright Data-Driven Testing Skill

## Workflow

1. **Identify Data-Driven Opportunities**
   - Review test cases for repeated logic with different data.
   - Suggest parameterization for similar tests.

2. **Extract Test Data**
   - Move static values into arrays, objects, or external files (JSON, CSV).
   - Ensure data is easy to update and review.

3. **Refactor with test.each**
   - Use Playwright's `test.describe` and `test.each` (or `forEach`) to iterate over data sets.
   - Keep test logic DRY (Don't Repeat Yourself).

4. **Validate Coverage**
   - Check that all relevant data permutations are tested.
   - Highlight missing or redundant cases.

5. **Best Practices**
   - Keep data and logic separate.
   - Use clear naming for data sets.
   - Prefer external data files for large matrices.
   - Ensure test output is readable and failures are traceable to data.

6. **Anti-Patterns to Avoid**
   - Hardcoded values in test logic
   - Duplicated test blocks for each data set
   - Mixing data setup with assertions

## Completion Criteria
- All repeated logic is parameterized
- Test data is separated from logic
- Coverage is validated and documented
- No hardcoded or duplicated logic remains
- Tests are maintainable and easy to extend

## Example Prompts
- "/playwright-data-driven: Refactor these tests to use data-driven methodology."
- "/playwright-data-driven: Review my Playwright tests for parameterization opportunities."
- "/playwright-data-driven: Suggest a test matrix for this scenario."

## Related Customizations
- Playwright POM skill
- Test reporting skill
- Data file loader skill
