# Test Plan V1: QA-Pulse

## 1. Test Categories
- **Smoke:** Basic sanity check of the main dashboard and bug creation.
- **Sanity:** Functional verification of bug status transitions (Open -> Fixed).
- **Regression:** End-to-end flow from login to bug deletion.

## 2. Testing Layers
- **Integration (API):** Verify Supabase CRUD operations.
- **Functional:** Feature-specific behavior (e.g., status updates).
- **E2E:** User scenarios (User creates a bug -> verifies it in list).

## 3. UI Requirements
- All elements must have `data-testid` attributes.
- If UI coverage is incomplete, a specific UI suite must be created.