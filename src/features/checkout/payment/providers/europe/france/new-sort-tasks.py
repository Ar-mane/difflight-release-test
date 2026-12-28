from collections import deque


def sort_tasks(tasks, needs):
    """Puts every task after the ones it needs."""
    missing = {task: len(needs.get(task, [])) for task in tasks}
    ready = deque(task for task in tasks if missing[task] == 0)
    ordered = []
    while ready:
        task = ready.popleft()
        ordered.append(task)
        for other in tasks:
            if task in needs.get(other, []):
                missing[other] -= 1
                if missing[other] == 0:
                    ready.append(other)
    return ordered
