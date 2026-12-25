from threading import Event
from time import monotonic

from .contract import Failure


MAX_SECONDS = 5.0
PROGRESS_STEPS = 1000


class Budget:
    def __init__(self, started: float, seconds: float, cancel: Event | None):
        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:
            raise Failure("ARGUMENT")
        if cancel is not None and not isinstance(cancel, Event):
            raise Failure("ARGUMENT")
        self.deadline = started + seconds
        self.cancel = cancel
        self.reason: str | None = None
        self.progress_calls = 0

    def poll(self) -> str | None:
        if self.reason is None:
            if self.cancel is not None and self.cancel.is_set():
                self.reason = "CANCELLED"
            elif monotonic() >= self.deadline:
                self.reason = "TIMEOUT"
        return self.reason

    def progress(self) -> int:
        self.progress_calls += 1
        return int(self.poll() is not None)

    def ensure(self) -> None:
        reason = self.poll()
        if reason is not None:
            raise Failure(reason)
