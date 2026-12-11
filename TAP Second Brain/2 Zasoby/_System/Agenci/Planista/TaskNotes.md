# TaskNotes operations

1. Confirm the selected vault and call the TaskNotes health tool. Compare both vault paths. Read configured statuses if completion is ambiguous.
2. Use TaskNotes list or query tools and narrow to the requested context. Check pagination and distinguish zero results from a partial response. Preserve the difference between `scheduled` and `due`.
3. If the user authorizes a task mutation, read the current task first. Follow the connected tool's `confirm`, request identifier and revision requirements. Preserve fields outside the request, use the established schema and read the task back before reporting success. On uncertainty, inspect current state before retrying.
