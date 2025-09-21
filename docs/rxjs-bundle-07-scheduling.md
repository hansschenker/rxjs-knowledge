# scheduling

=== RxJS Bundle 07: Scheduling & Timing ===
Files: 16

* rx-net-and-rxjs-scheduler-what-where-when.txt  (C:\Users\HP\Learning-Local\Hans-Learnings\_Rxjs-Deep-Dive-Course\rx-net-and-rxjs-scheduler-what-where-when.txt)
* rxjs-scheduler-rxjs-dev.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_text\_rxjs\_intro\rxjs-scheduler-rxjs-dev.txt)
* rxjs-dev-schedulers.txt  (C:\Users\HP\Learning-Local\RxJs\_xgrok-course-details\rxjs-dev-schedulers.txt)
* rxjs-subscription-wraps-the-connection-of-an-observer-to-an-observable.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_all\rxjs-subscription-wraps-the-connection-of-an-observer-to-an-observable.txt)
* rxjs-schedulers-brian-troncone-ultimatecourses.txt  (C:\Users\HP\Learning-Local\RxJs\_textfiles\rxjs\rxjs-schedulers-brian-troncone-ultimatecourses.txt)
* rxjs-operator-grouping-10-utility.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_course-v2\operators\_operator_grouping_chatgpt\rxjs-operator-grouping-10-utility.txt)
* rxjs-09-08-helpWith.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-09\custom-generic-operators\rxjs-09-08-helpWith.txt)
* rxjs-observeOn-alexander-poshtaruk.txt  (C:\Users\HP\Learning-Local\Hans-Learnings\_Rxjs-Deep-Dive-Course\rxjs-observeOn-alexander-poshtaruk.txt)
* rxjs-schedulers-michael-hladky.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_all\rxjs-schedulers-michael-hladky.txt)
* rxjs-scheduling-microsoft-blog.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_all\rxjs-scheduling-microsoft-blog.txt)
* rxjs-source-operator-range-explanation.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_all\rxjs-source-operator-range-explanation.txt)
* rxjs-operator-list-timing-operators-bdd.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_all\rxjs-operator-list-timing-operators-bdd.txt)
* 07 RxJs Scheduler Details (audio-extractor.net)-text.txt  (C:\Users\HP\Learning-Local\Hans-Fotos\07 RxJs Scheduler Details (audio-extractor.net)-text.txt)
* rxjs-mostjs-types.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-Textfiles\rxjs-mostjs-types.txt)
* Module-07-RxJS-in-Action.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_course_v3\Module-07-RxJS-in-Action.txt)
* rxjs-time-related-functions-and-operators.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_text\_rxjs\_operators\rxjs-time-related-functions-and-operators.txt)



## rx-net-and-rxjs-scheduler-what-where-when.txt

The Scheduler answers 3 questions:
1. what: what values
2. when: when emit the values
3. where: where in the Javascript Runtime will executed: microtask, macrotask, stack


ChatGPT said:

Thought for 5 seconds
Below is a focused, formal‐style explanation showing how a Scheduler in RxJS (and by close analogy in Rx.NET) “answers” the three questions you have enumerated:

What (which values are produced—or, more precisely, which work is performed)

When (at what point in time those values are emitted or that work is scheduled)

Where (in which part of the JavaScript runtime’s execution‐model—stack, microtask queue, or macrotask queue—the work actually runs)

I will treat each question in turn, making precise the typing and behavior of RxJS’s SchedulerLike and its built‐in implementations (queueScheduler, asapScheduler, asyncScheduler, animationFrameScheduler), and contrasting briefly with the analogous concepts in Rx.NET. Wherever relevant, I will give TypeScript signatures and note how they influence “what,” “when,” and “where.”

1. “What”: Defining the Work or Values
```ts
1.1 The Observable Pipeline vs. the Scheduler Responsibility
In RxJS, an Observable<T> (or the chain of pipeable operators that produces an Observable) declares what values should ultimately be produced. For example, if you write:
```

ts
Copy
Edit
```ts
import { Observable, of } from 'rxjs';
import { map, filter } from 'rxjs/operators';
```

```ts
const source$: Observable<number> = of(1, 2, 3, 4, 5).pipe(
  filter((x) => x % 2 === 1),
  map((x) => x * 10)
);
here, the pipeline is responsible for “what” – namely, it will emit the sequence 10, 30, 50. The Scheduler does not decide those values; it merely decides when and where the notifications flow downstream.
```

```ts
Formally, an RxJS SchedulerLike has no direct knowledge of “what the next value is.” Instead, it manages the “scheduling of notifications.” In TypeScript, the interface looks like:
```

ts
Copy
Edit
```ts
export interface SchedulerLike {
  /** Returns a numeric clock value (milliseconds since UNIX epoch). */
  now(): number;
```

  /**
   * Schedule a piece of work (a callback) to run.
   * @param work  A function (with optional state) that will be invoked by the Scheduler.
   * @param delay The delay, in milliseconds, before invoking `work`. Default: 0.
   * @param state An optional “state” object passed to `work` on invocation.
   */
  schedule<T>(
```ts
    work: (this: Subscription, state?: T) => void,
    delay?: number,
    state?: T
  ): Subscription;
}
Notice that the schedule method accepts a function (state?: T) => void. This function is typically the logic that either:
```

Pulls (or computes) the next value, or

Pushes the next value downstream (i.e., calls observer.next(...)).

```ts
In other words, the Scheduler—and its schedule method—simply takes “some action” (the work callback) and ensures it is executed according to timing and context rules. The work callback knows “what” it will do (e.g., subscribe to a source, emit a value, run an operator step).
```

```ts
1.2 Example: A Cold Observable That Emits “What” on Each Tick
Consider a simple example where “what” is to generate a random number every time the clock ticks:
```

ts
Copy
Edit
```ts
import { Observable, Subscription, SchedulerLike } from 'rxjs';
```

/** A pseudo‐generator of random numbers at each tick. */
function randomInterval(
  scheduler: SchedulerLike,
  period: number
```ts
): Observable<number> {
  return new Observable<number>((observer) => {
    // Define the “work” function: this captures exactly _what_ to do on each run.
    const work = (self: Subscription, state?: unknown) => {
      observer.next(Math.random()); // <-- “what” is the random number
      // Schedule the next tick
      self.add(scheduler.schedule(work, period));
    };
```

    // Kick off the first tick immediately
```ts
    const sub = scheduler.schedule(work, 0);
    return sub; // Unsubscribing stops any future work
  });
}
In this snippet:
```

The “what” is clearly observer.next(Math.random()).

The Scheduler does not generate “what”; it merely calls work(...) at the appropriate times (0 ms for the first tick, then every period ms thereafter).

Hence, in short:

```ts
The Observable pipeline (and the specific “work” callback passed to schedule) defines “what” values will flow. The Scheduler’s job is simply to invoke that callback in the future, with whatever state it requires.
```

2. “When”: Timing of Emissions
2.1 Scheduler’s Clock and Delay Parameter
now() returns the current time (in ms). An operator like delay(1000) or a call to schedule(..., 1000) uses now() internally to calculate dueTime = now() + 1000.

The delay parameter (second argument to schedule) tells the Scheduler “how long to wait before invoking work.” A delay of 0 means “as soon as possible.”

2.2 Immediate vs. Next‐Tick vs. Periodic
Immediate Scheduling (delay = 0)

If you call scheduler.schedule(work, 0), you’re asking:

“Invoke work as soon as you can, but not right now on the same call‐stack. Instead, put it in the appropriate queue (see “where” below).”

For example:

ts
Copy
Edit
```ts
queueScheduler.schedule(() => console.log('A'), 0);
console.log('B');
// Output order in a plain JS runtime:
//   A
//   B
// because queueScheduler runs tasks synchronously in a FIFO queue before unwinding?
Actually, queueScheduler will execute any pending scheduled tasks synchronously, but because it’s a FIFO queue, tasks are run immediately if there is no outer subscription. In practice, if there is no nesting of queueScheduler calls, you may see A before B. Conversely,
```

ts
Copy
Edit
```ts
asyncScheduler.schedule(() => console.log('A'), 0);
console.log('B');
// Output:
//   B
//   A
// because asyncScheduler uses setTimeout(..., 0), which goes to the macrotask queue.
Delayed Scheduling (delay > 0)
```

If you call scheduler.schedule(work, 500), the Scheduler calculates “targetTime = now() + 500” and will invoke work no sooner than when the clock reaches or surpasses that targetTime.

Implementation detail:

asyncScheduler uses setTimeout(work, delay) under the hood, so it will run after at least delay ms in the macrotask queue.

asapScheduler uses a microtask queue (Promise.resolve().then(...)) when delay === 0, but if delay > 0 it usually forks over to asyncScheduler (so it becomes a macrotask).

Periodic Scheduling

When you supply a state parameter and the work callback reschedules itself recursively, you obtain a periodic effect. For example:

ts
Copy
Edit
function periodicCounter(
  scheduler: SchedulerLike,
  period: number
```ts
): Observable<number> {
  return new Observable<number>((observer) => {
    let count = 0;
    const work = (sub: Subscription) => {
      observer.next(count++);
      sub.add(scheduler.schedule(work, period));
    };
    const sub = scheduler.schedule(work, period);
    return sub;
  });
}
Here, work is scheduled the first time after period ms, then at each invocation it immediately enqueues itself for the next tick.
```

2.3 Typical “When” Use Cases in RxJS
delay Operator

ts
Copy
Edit
function delay<T>(
  due: number,
  scheduler: SchedulerLike = asyncScheduler
): OperatorFunction<T, T> {
```ts
  return (source: Observable<T>) =>
    new Observable<T>((observer) => {
      const sub = source.subscribe({
        next(value) {
          scheduler.schedule(() => observer.next(value), due);
        },
        error(err) {
          scheduler.schedule(() => observer.error(err), due);
        },
        complete() {
          scheduler.schedule(() => observer.complete(), due);
        },
      });
      return sub;
    });
}
“When” ⇒ each next, error, or complete is deferred by due milliseconds.
```

By default, it uses asyncScheduler, so these notifications land in the macrotask queue after due.

throttleTime / debounceTime

Those operators rely on nested calls to schedule with specific delays (plus logic to cancel previous scheduled notifications). They govern “when, and only when enough time has passed.”

interval

ts
Copy
Edit
function interval(
  period: number,
  scheduler: SchedulerLike = asyncScheduler
```ts
): Observable<number> {
  return new Observable<number>((observer) => {
    let counter = 0;
    const work = (self: Subscription) => {
      observer.next(counter++);
      self.add(scheduler.schedule(work, period));
    };
    const sub = scheduler.schedule(work, period);
    return sub;
  });
}
This emits 0, 1, 2, … at intervals of approximately period ms.
```

In all of these examples, the Scheduler’s “when” is completely determined by the delay parameter and its choice of underlying timing mechanism.

3. “Where”: Execution Context in JavaScript (Microtask, Macrotask, Stack)
3.1 JavaScript’s Three Execution Levels
Stack (Synchronous)

```ts
Any function you call directly, without involving Promises or setTimeout, executes immediately on the current call stack. If an Observable operator does not explicitly schedule via a Scheduler, it often executes synchronously on subscription (this is effectively “the stack”).
```

Example:

ts
Copy
Edit
of(1, 2, 3)
```ts
  .pipe(map((x) => x * 2))
  .subscribe((x) => console.log(x));
// Immediately prints 2, 4, 6 on the stack, before returning from subscribe.
Microtask Queue
```

Promises and queueMicrotask(...) push callbacks into the microtask queue, which always drains before the next macrotask (e.g., before the next setTimeout).

In RxJS, the asapScheduler uses this microtask queue. Concretely, it does something like:

ts
Copy
Edit
```ts
const asap = {
  now: () => Date.now(),
  schedule: (work, delay = 0, state) => {
    let closed = false;
    const sub = new Subscription(() => (closed = true));
    const invoke = () => {
      if (!closed) work.call(sub, state);
    };
    if (delay > 0) {
      // Fallback to macrotask if delayed
      setTimeout(invoke, delay);
    } else {
      // Microtask: Promise.resolve().then(...)
      Promise.resolve().then(invoke);
    }
    return sub;
  },
} as SchedulerLike;
“Where”: with asapScheduler.schedule(work, 0), work runs in the microtask queue, just after the current synchronous code finishes but before any macrotasks.
```

Macrotask Queue (Task Queue)

This is where setTimeout, setInterval, and browser event callbacks (e.g., click, XHR callbacks) are enqueued.

In RxJS, the asyncScheduler is implemented essentially as:

ts
Copy
Edit
```ts
const asyncScheduler: SchedulerLike = {
  now: () => Date.now(),
  schedule: (work, delay = 0, state) => {
    let closed = false;
    const handle = setTimeout(() => {
      if (!closed) work.call(sub, state);
    }, delay);
```

```ts
    const sub = new Subscription(() => {
      closed = true;
      clearTimeout(handle);
    });
```

```ts
    return sub;
  },
};
“Where”: with asyncScheduler.schedule(work, X), work will land in the macrotask queue after at least X ms.
```

Animation Frame Queue

The animationFrameScheduler sits in between: it uses requestAnimationFrame(...) (a specialized browser API).

Its job is to schedule tasks right before the next repaint. Thus, those tasks are neither strictly microtasks nor macrotasks in the classic JS sense, but they run at a well‐defined point in the browser’s frame cycle.

Implementation sketch:

ts
Copy
Edit
```ts
const animationFrameScheduler: SchedulerLike = {
  now: () => performance.now(),
  schedule: (work, delay = 0, state) => {
    let closed = false;
    let start = performance.now();
```

```ts
    const invoke = () => {
      if (closed) return;
      const elapsed = performance.now() - start;
      if (elapsed >= delay) {
        work.call(sub, state);
      } else {
        // still need to wait
        requestAnimationFrame(invoke);
      }
    };
```

```ts
    const id = requestAnimationFrame(invoke);
    const sub = new Subscription(() => {
      closed = true;
      cancelAnimationFrame(id);
    });
```

```ts
    return sub;
  },
};
“Where”: work runs in the browser’s animation frame callback, typically ~60 fps (i.e., ~16 ms intervals).
```

3.2 Mapping Scheduler to “Stack”, “Microtask”, “Macrotask”
Scheduler	Underlying Mechanism	JavaScript Context	RxJS Export
Synchronous	Direct function call (no scheduling)	Call stack (current tick)	(No scheduler; default pipe)
queueScheduler	FIFO queue, executed immediately within same event loop micro/macro flush, but still on the call stack if no nested scheduling	Call stack (still synchronous, but ordered)	queueScheduler
asapScheduler	Promise.resolve().then(...)	Microtask queue (after current stack, before macrotask)	asapScheduler
asyncScheduler	setTimeout(fn, delay)	Macrotask queue (next tick if delay=0, otherwise at least delay ms)	asyncScheduler
animationFrameScheduler	requestAnimationFrame(fn)	Browser’s animation frame callback	animationFrameScheduler

Note: In Node.js (outside of a browser), the distinction between microtask and macrotask still exists (e.g., process.nextTick vs. setImmediate), but RxJS’s schedulers abstract over those details so that the same APIs work in both browser and Node contexts.

3.3 Rx.NET Analogy: “Where” in .NET’s Threading Model
In Rx.NET, “where” is largely determined by which IScheduler you choose:

ImmediateScheduler.Instance → Executes work synchronously on the current thread (i.e., the “stack”).

CurrentThreadScheduler.Instance → Queues work, but does not start a new thread; it runs when the current thread’s scheduler queue is being drained.

NewThreadScheduler.Default → Spawns a brand‐new OS thread for each unit of work (parallelism).

TaskPoolScheduler.Default → Enqueues work to the .NET thread‐pool—so actual execution may happen on any thread‐pool thread.

DispatcherScheduler.Current (in WPF/UWP) → Marshals work onto the UI thread’s dispatcher (so “where” is the UI thread).

EventLoopScheduler → Runs all scheduled items on a dedicated single background thread in FIFO order.

Thus in Rx.NET, “where” is answered by selecting the particular scheduler abstraction that places work on a desired thread or synchronization context.

4. Putting It Together: A Complete Example Illustrating “What,” “When,” and “Where”
Below is a self‐contained TypeScript example (RxJS v7)” that explicitly shows:

What: we will transform a stream of click events into their timestamps plus a running count.

When: we intentionally debounce so that only one click per 300 ms window is emitted.

Where: we force each downstream notification to run in the microtask queue (via asapScheduler), ensuring UI updates happen before any pending macrotasks.

ts
Copy
Edit
```ts
import { fromEvent, Observable, Subscription, SchedulerLike } from 'rxjs';
import { map, scan, debounceTime, observeOn } from 'rxjs/operators';
import { asapScheduler } from 'rxjs';
```

/**
 * 1. “What”: define a pipeline that
 *    - Listens to clicks on document.
 *    - Maps each click to the timestamp.
 *    - Debounces to emit at most 1 click every 300 ms.
 *    - Keeps a running count of how many clicks have “survived” the debounce.
 *    - Emits objects { count, timestamp }.
 * 
 * 2. “When”: debounceTime(300) ensures that a click is only emitted if
 *    no newer click arrives within 300 ms.
 * 
 * 3. “Where”: observeOn(“asapScheduler”) forces all observer callbacks
 *    to run in the microtask queue.
 */

```ts
interface ClickInfo {
  count: number;
  timestamp: number;
}
```

function clickStreamAsDebouncedCount(
  scheduler: SchedulerLike
```ts
): Observable<ClickInfo> {
  // “What”: the raw event‐to‐timestamp projection
  const clicks$: Observable<number> = fromEvent<MouseEvent>(document, 'click').pipe(
    map((evt) => evt.timeStamp) // each value is the click’s event.timestamp
  );
```

  // Build the pipeline for “what” and “when”
```ts
  const pipeline$ = clicks$.pipe(
    debounceTime(300),     // “When”: wait 300 ms of silence before emitting
    scan(
      (acc: { count: number; lastTs: number }, ts: number) => ({
        count: acc.count + 1,
        lastTs: ts,
      }),
      { count: 0, lastTs: 0 }
    ),
    map(({ count, lastTs }) => ({ count, timestamp: lastTs }))
  );
```

  // “Where”: force downstream notifications into microtasks
```ts
  return pipeline$.pipe(observeOn(scheduler));
}
```

// Usage:

```ts
const debouncedClickCount$: Observable<ClickInfo> = clickStreamAsDebouncedCount(
  asapScheduler
);
```

```ts
const sub: Subscription = debouncedClickCount$.subscribe({
  next(info) {
    // Because we used observeOn(asapScheduler), this runs in a microtask.
    // If we had used asyncScheduler, it would run in a macrotask.
    console.log(`Debounced Click #${info.count} at ${info.timestamp}`);
  },
  error(err) {
    console.error('Error in click stream:', err);
  },
  complete() {
    console.log('Click stream completed (unlikely for infinite streams).');
  },
});
```

// To stop listening after 10 seconds:
```ts
setTimeout(() => sub.unsubscribe(), 10_000);
“What”:
```

```ts
The map((evt) => evt.timeStamp) step defines that each click maps to a numeric timestamp.
```

The scan(...) step accumulates a running count and retains the last timestamp.

Finally, we produce a { count, timestamp } object for output.

“When”:

The debounceTime(300) operator uses the default scheduler (asyncScheduler) to hold each value for 300 ms. If a new click arrives within 300 ms, the previous pending emission is canceled. Only after 300 ms of no new click is the scan step triggered.

Internally, debounceTime(300) roughly does:

ts
Copy
Edit
```ts
const debounced$ = new Observable<number>((observer) => {
  let innerSub: Subscription | null = null;
  const outerSub = source.subscribe({
    next(value) {
      if (innerSub) {
        innerSub.unsubscribe();
      }
      innerSub = asyncScheduler.schedule(() => {
        observer.next(value);
      }, 300);
    },
    error(err) {
      observer.error(err);
    },
    complete() {
      observer.complete();
    },
  });
  return () => {
    outerSub.unsubscribe();
    if (innerSub) innerSub.unsubscribe();
  };
});
In other words, “when” is solved by:
```

scheduling a callback after 300 ms in the macrotask queue (because asyncScheduler uses setTimeout), and

canceling that callback if a new value arrives earlier.

“Where”:

By appending .pipe(observeOn(asapScheduler)), we force all subsequent next/error/complete callbacks onto the microtask queue (because asapScheduler.schedule(work, 0) uses Promise.resolve().then(work)).

Thus, even though debounceTime(300) enqueues its emission in the macrotask queue (via asyncScheduler), the final logging callback is re‐scheduled into the microtask queue once the value has passed through debounce and scan.

5. Advanced TypeScript Typing: Ensuring “What,” “When,” “Where” Are Statically‐Checked
5.1 Strongly Typing a Custom Scheduler
If you want to provide a custom Scheduler that, for instance, logs every action before forwarding it to the underlying mechanism, you might do:

ts
Copy
Edit
```ts
import { SchedulerLike, Subscription } from 'rxjs';
```

/**
 * A “logging scheduler” that wraps an existing SchedulerLike,
 * printing each schedule call’s timestamp and delay.
 */
```ts
class LoggingScheduler implements SchedulerLike {
  constructor(private delegate: SchedulerLike) {}
```

  now(): number {
```ts
    return this.delegate.now();
  }
```

  schedule<T>(
```ts
    work: (this: Subscription, state?: T) => void,
    delay: number = 0,
    state?: T
  ): Subscription {
    console.log(
      `[LoggingScheduler] Scheduling work @ ${this.now()}ms with delay=${delay}ms`
    );
    // “Where” and “When” are delegated to the underlying scheduler.
    return this.delegate.schedule(work, delay, state);
  }
}
```

// Usage example:
```ts
const logScheduler = new LoggingScheduler(asyncScheduler);
```

/** Debounce using the logging scheduler so we can see “when” and/or “where.” */
```ts
const debounced$ = of('A', 'B', 'C').pipe(
  debounceTime(100, logScheduler),         // “When”: 100ms after last emission
  observeOn(logScheduler)                  // “Where”: move to microtask—except delay>0 forces macrotask
);
```

```ts
// Strong typing ensures `work` always sees `state` of correct type, etc.
Because LoggingScheduler implements the same SchedulerLike interface, any operator expecting a SchedulerLike (such as debounceTime, delay, observeOn) will accept it and use it to decide “when” and “where.”
```

```ts
The type system enforces that work must be a (this: Subscription, state?: T) => void, preventing you, for example, from scheduling a callback that expects a different signature.
```

```ts
5.2 Typing the Observable Pipeline
When you pipe multiple operators, TypeScript infers the correct output:
```

ts
Copy
Edit
```ts
import { fromEvent, Observable, mergeMap, debounceTime, observeOn, map } from 'rxjs';
```

```ts
// Starting with an Observable<MouseEvent>, next operator projects to Observable<number>, then to Observable<{ even: boolean, ts: number}>
const typed$ = fromEvent<MouseEvent>(document, 'click').pipe(
  map((evt) => evt.timeStamp),                   // => Observable<number>
  debounceTime(200, asyncScheduler),             // => Observable<number>
  map((ts) => ({ even: ts % 2 === 0, ts })),     // => Observable<{ even: boolean; ts: number }>
  observeOn(asapScheduler)                       // => Observable<{ even: boolean; ts: number }>
);
```

```ts
// typed$ is statically Observable<{ even: boolean; ts: number }>
typed$.subscribe((obj) => {
  // TypeScript knows obj.even is boolean, obj.ts is number.
  console.log(obj.even, obj.ts);
});
Here, TypeScript’s type inference ensures that each operator’s input and output types align.
```

```ts
Even though the Scheduler determines “when” and “where,” it does not modify the static type of the stream; it only changes the scheduling context.
```

6. Summary: How the Scheduler Answers “What,” “When,” and “Where”
What

```ts
Not the Scheduler’s responsibility. Instead, the “what” is embedded in the work (callback) you hand to schedule, and in the pipeline of operators that comprises your Observable<T>.
```

```ts
TypeScript guarantees that your callback’s signature (this: Subscription, state?: T) => void matches the generic T you want to carry around as “state.”
```

When

Determined by the delay parameter to schedule(...).

A delay of 0 is interpreted differently by each Scheduler:

queueScheduler will execute “as soon as possible” on the same stack (FIFO).

asapScheduler will queue a microtask (Promise.resolve().then(...)), so “when” is right after current stack but before next macrotask.

asyncScheduler uses setTimeout, so “when” is at least after you yield to the macrotask queue.

animationFrameScheduler schedules for the next repaint (roughly ~16 ms).

Where

The choice of Scheduler also fixes “where” in the JavaScript execution model:

Stack (synchronous) if you do not schedule at all, or if you use queueScheduler with no outer queue pending.

Microtask if you use asapScheduler with delay = 0.

Macrotask if you use asyncScheduler (regardless of whether delay = 0 or > 0).

Animation Frame if you use animationFrameScheduler.

In Rx.NET, “where” corresponds to choosing a scheduler that places work on the UI thread, thread‐pool thread, new thread, etc.

```ts
By choosing an appropriate SchedulerLike (in RxJS) or IScheduler (in Rx.NET), you precisely decide when that “what” (the Observable’s next‐value logic) is actually invoked, and where (on which queue, thread, or context) it executes. The separation of concerns remains clear:
```

```ts
“What” = the Observable’s pipeline (operators) and the callback passed to schedule.
```

“When” = the numeric delay parameter plus the particular timing mechanism inside the chosen scheduler.

“Where” = the underlying queuing system (call stack, microtask queue, macrotask queue, animation frame, or a .NET thread) encapsulated by the scheduler.











Search

Deep research

Create image







## rxjs-scheduler-rxjs-dev.txt

Scheduler
What is a Scheduler? A scheduler controls when a subscription starts and when notifications are delivered. It consists of three components.

A Scheduler is a data structure. It knows how to store and queue tasks based on priority or other criteria.
A Scheduler is an execution context. It denotes where and when the task is executed (e.g. immediately, or in another callback mechanism such as setTimeout or process.nextTick, or the animation frame).
A Scheduler has a (virtual) clock. It provides a notion of "time" by a getter method now() on the scheduler. Tasks being scheduled on a particular scheduler will adhere only to the time denoted by that clock.
```ts
A Scheduler lets you define in what execution context will an Observable deliver notifications to its Observer.
```

```ts
In the example below, we take the usual simple Observable that emits values 1, 2, 3 synchronously, and use the operator observeOn to specify the async scheduler to use for delivering those values.
```

content_copyopen_in_new
```ts
import { Observable, observeOn, asyncScheduler } from 'rxjs';
```
 
```ts
const observable = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.next(3);
  observer.complete();
}).pipe(
  observeOn(asyncScheduler)
);
```
 
```ts
console.log('just before subscribe');
observable.subscribe({
  next(x) {
    console.log('got value ' + x);
  },
  error(err) {
    console.error('something wrong occurred: ' + err);
  },
  complete() {
    console.log('done');
  },
});
console.log('just after subscribe');
Which executes with the output:
```

content_copyopen_in_new
```ts
just before subscribe
just after subscribe
got value 1
got value 2
got value 3
done
Notice how the notifications got value... were delivered after just after subscribe, which is different to the default behavior we have seen so far. This is because observeOn(asyncScheduler) introduces a proxy Observer between new Observable and the final Observer. Let's rename some identifiers to make that distinction obvious in the example code:
```

content_copyopen_in_new
```ts
import { Observable, observeOn, asyncScheduler } from 'rxjs';
```
 
```ts
const observable = new Observable((proxyObserver) => {
  proxyObserver.next(1);
  proxyObserver.next(2);
  proxyObserver.next(3);
  proxyObserver.complete();
}).pipe(
  observeOn(asyncScheduler)
);
```
 
```ts
const finalObserver = {
  next(x) {
    console.log('got value ' + x);
  },
  error(err) {
    console.error('something wrong occurred: ' + err);
  },
  complete() {
    console.log('done');
  },
};
```
 
```ts
console.log('just before subscribe');
observable.subscribe(finalObserver);
console.log('just after subscribe');
The proxyObserver is created in observeOn(asyncScheduler), and its next(val) function is approximately the following:
```

content_copyopen_in_new
```ts
const proxyObserver = {
  next(val) {
    asyncScheduler.schedule(
      (x) => finalObserver.next(x),
      0 /* delay */,
      val /* will be the x for the function above */
    );
  },
```

  // ...
```ts
};
The async Scheduler operates with a setTimeout or setInterval, even if the given delay was zero. As usual, in JavaScript, setTimeout(fn, 0) is known to run the function fn earliest on the next event loop iteration. This explains why got value 1 is delivered to the finalObserver after just after subscribe happened.
```

The schedule() method of a Scheduler takes a delay argument, which refers to a quantity of time relative to the Scheduler's own internal clock. A Scheduler's clock need not have any relation to the actual wall-clock time. This is how temporal operators like delay operate not on actual time, but on time dictated by the Scheduler's clock. This is specially useful in testing, where a virtual time Scheduler may be used to fake wall-clock time while in reality executing scheduled tasks synchronously.

Scheduler Types
The async Scheduler is one of the built-in schedulers provided by RxJS. Each of these can be created and returned by using static properties of the Scheduler object.

Scheduler	Purpose
null	By not passing any scheduler, notifications are delivered synchronously and recursively. Use this for constant-time operations or tail recursive operations.
queueScheduler	Schedules on a queue in the current event frame (trampoline scheduler). Use this for iteration operations.
asapScheduler	Schedules on the micro task queue, which is the same queue used for promises. Basically after the current job, but before the next job. Use this for asynchronous conversions.
asyncScheduler	Schedules work with setInterval. Use this for time-based operations.
animationFrameScheduler	Schedules task that will happen just before next browser content repaint. Can be used to create smooth browser animations.
Using Schedulers
```ts
You may have already used schedulers in your RxJS code without explicitly stating the type of schedulers to be used. This is because all Observable operators that deal with concurrency have optional schedulers. If you do not provide the scheduler, RxJS will pick a default scheduler by using the principle of least concurrency. This means that the scheduler which introduces the least amount of concurrency that satisfies the needs of the operator is chosen. For example, for operators returning an observable with a finite and small number of messages, RxJS uses no Scheduler, i.e. null or undefined. For operators returning a potentially large or infinite number of messages, queue Scheduler is used. For operators which use timers, async is used.
```

```ts
Because RxJS uses the least concurrency scheduler, you can pick a different scheduler if you want to introduce concurrency for performance purpose. To specify a particular scheduler, you can use those operator methods that take a scheduler, e.g., from([10, 20, 30], asyncScheduler).
```

```ts
Static creation operators usually take a Scheduler as argument. For instance, from(array, scheduler) lets you specify the Scheduler to use when delivering each notification converted from the array. It is usually the last argument to the operator. The following static creation operators take a Scheduler argument:
```

bindCallback
bindNodeCallback
combineLatest
concat
empty
```ts
from
fromPromise
interval
merge
of
range
throw
timer
Use subscribeOn to schedule in what context will the subscribe() call happen. By default, a subscribe() call on an Observable will happen synchronously and immediately. However, you may delay or schedule the actual subscription to happen on a given Scheduler, using the instance operator subscribeOn(scheduler), where scheduler is an argument you provide.
```

```ts
Use observeOn to schedule in what context will notifications be delivered. As we saw in the examples above, instance operator observeOn(scheduler) introduces a mediator Observer between the source Observable and the destination Observer, where the mediator schedules calls to the destination Observer using your given scheduler.
```

Instance operators may take a Scheduler as argument.

Time-related operators like bufferTime, debounceTime, delay, auditTime, sampleTime, throttleTime, timeInterval, timeout, timeoutWith, windowTime all take a Scheduler as the last argument, and otherwise operate by default on the asyncScheduler.

Other instance operators that take a Scheduler as argument: cache, combineLatest, concat, expand, merge, publishReplay, startWith.

Notice that both cache and publishReplay accept a Scheduler because they utilize a ReplaySubject. The constructor of a ReplaySubjects takes an optional Scheduler as the last argument because ReplaySubject may deal with time, which only makes sense in the context of a Scheduler. By default, a ReplaySubject uses the queue Scheduler to provide a clock.



## rxjs-dev-schedulers.txt

Scheduler
What is a Scheduler? A scheduler controls when a subscription starts and when notifications are delivered. It consists of three components.

A Scheduler is a data structure. It knows how to store and queue tasks based on priority or other criteria.
A Scheduler is an execution context. It denotes where and when the task is executed (e.g. immediately, or in another callback mechanism such as setTimeout or process.nextTick, or the animation frame).
A Scheduler has a (virtual) clock. It provides a notion of "time" by a getter method now() on the scheduler. Tasks being scheduled on a particular scheduler will adhere only to the time denoted by that clock.
```ts
A Scheduler lets you define in what execution context will an Observable deliver notifications to its Observer.
```

```ts
In the example below, we take the usual simple Observable that emits values 1, 2, 3 synchronously, and use the operator observeOn to specify the async scheduler to use for delivering those values.
```

```ts
The async Scheduler operates with a setTimeout or setInterval, even if the given delay was zero. As usual, in JavaScript, setTimeout(fn, 0) is known to run the function fn earliest on the next event loop iteration. This explains why got value 1 is delivered to the finalObserver after just after subscribe happened.
```

The schedule() method of a Scheduler takes a delay argument, which refers to a quantity of time relative to the Scheduler's own internal clock. A Scheduler's clock need not have any relation to the actual wall-clock time. This is how temporal operators like delay operate not on actual time, but on time dictated by the Scheduler's clock. This is specially useful in testing, where a virtual time Scheduler may be used to fake wall-clock time while in reality executing scheduled tasks synchronously.

Scheduler Types
The async Scheduler is one of the built-in schedulers provided by RxJS. Each of these can be created and returned by using static properties of the Scheduler object.

Scheduler	Purpose
null	By not passing any scheduler, notifications are delivered synchronously and recursively. Use this for constant-time operations or tail recursive operations.
queueScheduler	Schedules on a queue in the current event frame (trampoline scheduler). Use this for iteration operations.
asapScheduler	Schedules on the micro task queue, which is the same queue used for promises. Basically after the current job, but before the next job. Use this for asynchronous conversions.
asyncScheduler	Schedules work with setInterval. Use this for time-based operations.
animationFrameScheduler	Schedules task that will happen just before next browser content repaint. Can be used to create smooth browser animations.
Using Schedulers
```ts
You may have already used schedulers in your RxJS code without explicitly stating the type of schedulers to be used. This is because all Observable operators that deal with concurrency have optional schedulers. If you do not provide the scheduler, RxJS will pick a default scheduler by using the principle of least concurrency. This means that the scheduler which introduces the least amount of concurrency that satisfies the needs of the operator is chosen. For example, for operators returning an observable with a finite and small number of messages, RxJS uses no Scheduler, i.e. null or undefined. For operators returning a potentially large or infinite number of messages, queue Scheduler is used. For operators which use timers, async is used.
```

```ts
Because RxJS uses the least concurrency scheduler, you can pick a different scheduler if you want to introduce concurrency for performance purpose. To specify a particular scheduler, you can use those operator methods that take a scheduler, e.g., from([10, 20, 30], asyncScheduler).
```

```ts
Static creation operators usually take a Scheduler as argument. For instance, from(array, scheduler) lets you specify the Scheduler to use when delivering each notification converted from the array. It is usually the last argument to the operator. The following static creation operators take a Scheduler argument:
```

bindCallback
bindNodeCallback
combineLatest
concat
empty
```ts
from
fromPromise
interval
merge
of
range
throw
timer
Use subscribeOn to schedule in what context will the subscribe() call happen. By default, a subscribe() call on an Observable will happen synchronously and immediately. However, you may delay or schedule the actual subscription to happen on a given Scheduler, using the instance operator subscribeOn(scheduler), where scheduler is an argument you provide.
```

```ts
Use observeOn to schedule in what context will notifications be delivered. As we saw in the examples above, instance operator observeOn(scheduler) introduces a mediator Observer between the source Observable and the destination Observer, where the mediator schedules calls to the destination Observer using your given scheduler.
```

Instance operators may take a Scheduler as argument.

Time-related operators like bufferTime, debounceTime, delay, auditTime, sampleTime, throttleTime, timeInterval, timeout, timeoutWith, windowTime all take a Scheduler as the last argument, and otherwise operate by default on the asyncScheduler.

Other instance operators that take a Scheduler as argument: cache, combineLatest, concat, expand, merge, publishReplay, startWith.

Notice that both cache and publishReplay accept a Scheduler because they utilize a ReplaySubject. The constructor of a ReplaySubjects takes an optional Scheduler as the last argument because ReplaySubject may deal with time, which only makes sense in the context of a Scheduler. By default, a ReplaySubject uses the queue Scheduler to provide a clock.





## rxjs-subscription-wraps-the-connection-of-an-observer-to-an-observable.txt

```ts
Observable (Quick Version)
```

. A set of values over time
. On subscription, ties and observer to a producer of values
. On completion or unsubscription, executes tear down

Different methods of animation

· CSS

. JavaScript
. Raw JavaScript
. Web Animation API (Some browsers)
. JQuery
. D3
. Greensock
. ... so many more


Animation (defined)

"The technique of photographing successive drawings or positions of
puppets or models to create an illusion of movement when the movie
is shown as a sequence"

Elements of time in animations

. Frame rate
. Duration or Velocity

Frame
A moment in time at which to adjust position and render


requestAnimationFrame

// schedule an update to the view
```ts
const id = requestAnimationFrame(() => {
// update some view attributes here
});
```

// cancel your view updates before they happen
```ts
cancelAnimationFrame(id);
```


RxJS 5 has a Scheduler for that

// schedule an update to the view
```ts
const subscription = Rx.Scheduler.animationFrame. schedule(() => {
// update view here
```

// cancel update to view here
```ts
subscription.unsubscribe();
```


What is a Scheduler in Rx?

Schedulers control timing around when events occur:

. next
· error
. complete
· subscription

What is a Scheduler in Rx?

```ts
Used in Observable most creation methods if provided as the last
argument:
```

```ts
. Observable.of(1, 2, 3, scheduler);
. Observable. from(['foo', 'bar'], scheduler);
. Observable.range(0, 10, scheduler);
. Observable.timer(1000, scheduler);
```


What is a Scheduler in Rx?

Used with special operators for control over when existing observables'
events occur:

```ts
. someObservable$. observeOn(scheduler);
. someObservable$. subscribeOn(scheduler);
```


RxJS 5 Schedulers

. queue - During the same "job" but on a queue. Aka "breadth first".
. asap - Next "job" aka "microtask".
. async - Next "timeout".
. animationFrame - Next requestAnimationFrame

Output 518px

Rx.Scheduler.animationFrame

10

JavaScript .

```ts
1 console.clear();
2
3 const ball = document.querySelector('.ball');
4
5 Rx.Observable. interval(
6
7
8)
9 .subscribe((frame) => {
ball.style.transform = 'translate3d(0,${frame}px,0)';
11 })
```


requestAnimationFrame is
non-deterministic
(That means we don't know when it'll fire)


Velocity is very simple math

velocity = distance / duration

Animate by velocity

. Move by V units every T time units (e.g. 5 pixels per ms)
. Used for never-ending animations
. Useful in games, loading spinners, etc.

Animate by duration

. Move to position X over T time units
. Used for animations occurring over a specific amount of time
· Useful for data visualizations, transitions, etc.



Take our observable of frame numbers

```ts
const scheduler = Rx. Scheduler.animationFrame;
```

```ts
const start = scheduler.now();
```

```ts
Observable.interval(0, scheduler)
.map(() => scheduler.now() - start);
```


RxJS Trick: Wrap it in a `defer'

```ts
const scheduler = Rx. Scheduler. animationFrame;
```

```ts
Observable.defer(() => {
const start = scheduler.now();
```

```ts
return Observable.interval(0, scheduler)
.map(() => scheduler.now() - start);
```

```ts
});
```


Higher-order function to provide scheduler

```ts
const scheduler = Rx.Scheduler.animationFrame;
```

```ts
const msElapsed = (scheduler = Rx.Scheduler.animationFrame)
Observable.defer(() => {
const start = scheduler.now();
```

```ts
return Observable.interval(0, scheduler)
.map(() => scheduler.now() - start);
```

```ts
});
```


```ts
Now let's apply that to a velocity
```

```ts
const pixelsPerSecond = 50;
```

msElapsed()
```ts
.map(ms => pixelsPerSecond * ms / 1000);
```


Higher-order function to make it more useful

```ts
const pixelsPerSecond = (v) => (ms) => v * ms / 1000;
```

msElapsed()
```ts
.map(pixelsPerSecond(50));
```


```ts
console.clear();
const ball = document.querySelector('.ball');
const { Observable, Scheduler } = Rx;
const msElapsed = (scheduler = Scheduler. animationFrame) =>
Observable.defer(() => {
const start = scheduler.now();
```

```ts
return Observable. interval(e, scheduler)
.map(() => scheduler.now() - start);
```

```ts
const pixelsPerSecond = (v) => (ms) m> v * ms / 1000;
msElapsed ()
.map(pixelsPerSecond(50))
.subscribe((frame) => {
ball.style.transform = 'translate3d(0,${frame}px,e)';
```


Recap: Velocity-based Animations

. Set of time differences on animation frame
. Map those time differences into position differences
. Simplest form of animations

22:39


... and just use takeWhile

```ts
const pixelsPerSecond = (v) => (ms) => v * ms / 1000;
```

msElapsed()
```ts
.takeWhile(t => t <= 2000)
.map(pixelsPerSecond(50));
```


What if we could treat all duration-based
animations the same?
. We know it has a start point
. We know it's going to end
. It's all numbers so we can scale it to any form we like



Let's treat them as
percentages
(From 0-> 1)



Build a duration observable

```ts
const duration = (ms) =>
msElapsed()
.map(ems => ems / ms)
.takeWhile(t => t <= 1);
```



Giving us a range of values between 0 and 1

```ts
const duration = (ms, scheduler = Rx. Scheduler.animationFrame)
msElapsed(scheduler)
.map(ems => ems / ms)
.takeWhile(t => t <= 1);
```

```ts
=>
```

0 ... 0.1 ... 0.22 ... 0.43 ... 0.56 ... 0.67 ... 0.71 ... 0.77 ... 0.81 ... 0.88 ... 0.9 ... 0.97 ... 1


Moving over a distance
is simple multiplication

```ts
const distance = 300;
```

duration(2000)
```ts
.map(t => t * distance);
```


Make distance a higher-order function

```ts
const distance = (d) => (t) =>t * d;
```

duration(2000)
```ts
.map(distance(300));
```



```ts
console.clear();
```

```ts
const ball = document.querySelector('.ball');
```

```ts
const { Observable, Scheduler } = Rx;
```

```ts
const msElapsed = (scheduler = Scheduler. animationFrame) =>
Observable.defer(() => {
const start = scheduler.now();
```

```ts
return Observable. interval(0, scheduler)
.map(() => scheduler.now() - start);
```

```ts
const duration = (ms, scheduler = Scheduler. animationFrame) =>
msElapsed(scheduler)
.map(ems => ems / ms)
.takeWhile(t => t <= 1);
```

```ts
const distance = (d) => (t) => t * d;
```

duration(2000)
.map(distance(300))
```ts
.subscribe((frame) => {
ball.style.transform = 'translate3d(e,${frame}px,0)';
```


Adding Easing
(bounce effects, elastic effects, etc)


Duration observables are always 0 to 1

. No matter how long the duration
. O to 1 can also represent the distance travelled (0% to 100%)
. We can create an easing function that transforms the 0 to 1 duration
values to a different 0 to 1 distance value
. github.com/mattdesl/eases


elasticOut ease function

```ts
// from https://github.com/mattdesl/eases
// which is based on @robpenner's easing functions
const elasticOut = (t) => {
return Math.sin(-13.0 * (t + 1.0)>
Math.PI/2) *
Math.pow(2.0, -10.0 * t) +
1.0;
```

duration(2000)
.map(elasticOut)
```ts
.map(distance(300));
```


```ts
const duration = (ms, scheduler = Scheduler.animationFrame) ">
msElapsed(scheduler)
.map(ems => ems / ms)
.takewhile(t => t <= 1);
```

```ts
const distance = (d) => (t) => t * d;
// from https://github.com/mattdesl/eases
// which is based on @robpenner's easing functions
const elasticout = (t) => {
return Math.sin(-13.0 * (t + 1.0) *
Math.PI/2) *
Math.pow(2.0, -10.0 * t) +
1.0;
```

duration(2000)
.map(elasticOut)
.map(distance(300))
```ts
.subscribe((frame) => {
ball.style.transform = 'translate3d(e,${frame}px,0)';
```

Making animations more reusable

duration(2000)
.map(elasticOut)
.map(distance(300))
```ts
.subscribe((frame) => {
ball.style.transform = 'translate3d(0,${frame}px,0)';
});
```

Making animations more reusable

```ts
const moveBall = (duration$) =>
duration$
.map(elasticOut)
.map(distance(300))
.do((frame) => {
ball.style.transform = 'translate3d(0,${frame}px,0)';
});
```

moveBall(duration(2000))
```ts
.subscribe();
```



```ts
};
```

```ts
const moveBall = (duration$) =>
duration$
.map(elasticout)
.map(distance(300))
.do((frame) => {
ball.style.transform = 'translate3d(0,${frame}px,e)';
```

moveBall(duration(2000))
```ts
.subscribe();
```

```ts
const distance = (d) => (t) => t * d;
```

```ts
// from https://github.com/mattdesl/eases
// which is based on @robpenner's easing functions
const elasticout = (t) => {
return Math.sin(-13.0 * (t + 1.0) *
Math.PI/2) *
Math.pow(2.0, -10.0 * t) +
1.0;
```



Even more reusable

```ts
const moveDown = (elem) => (duration$)
duration$
.map(elasticOut)
.map(distance(300))
.do((frame) => {
elem.style.transform = 'translate3d(0,${frame}px,0)';
});
```

```ts
const moveBall = moveDown(ball);
```

moveDown(ball)(duration(2000))
```ts
.subscribe();
```



Even more reusable

```ts
const moveDown = (elem) => (duration$)
duration$
.map(elasticOut)
.map(distance(300))
.do((frame) => {
elem.style.transform = 'translate3d(0,${frame}px,0)';
```

```ts
const moveBall = moveDown(ball);
```

moveDown(ball)(duration(2000))
```ts
.subscribe();
```

```ts
const duration = (ms, scheduler = Scheduler.animationFrame) =>
msElapsed(scheduler)
.map(ems => ems / ms)
.takewhile(t => t <= 1)
.concat(Observable.of(1));
const distance = (d) => (t) => t * d;
// from https://github.com/mattdesl/eases
// which is based on @robpenner's easing functions
const elasticOut = (t) => {
return Math.sin(-13.0 * (t + 1.0) *
Math.PI/2) *
Math.pow(2.0, -10.0 * t) +
1.0;
```

```ts
const moveDown = (ball) => (duration$) =>
duration$
.map(elasticOut)
chan
.map(distance(300))
.do((frame) => {
ball.style.transform = 'translate3d(0,${frame]px,0)';
```

```ts
const balls = document.querySelectorAll('.ball');
Observable. from(balls)
.mergeMap((ball, i) =>
duration(1000).let(moveDown(ball))
subseribe():
)
```


```ts
const duration = (ms, scheduler = Scheduler. animationFrame) =>
msElapsed(scheduler)
.map(ems => ems / ms)
.takewhile(t => t <= 1)
.concat(Observable.of(1));
const distance = (d) => (t) => t * d;
// from https://github.com/mattdesl/eases
// which is based on @robpenner's easing functions
const elasticout = (t) => {
return Math.sin(-13.0 * (t + 1.0) *
Math.PI/2) *
Math.pow(2.0, -10.0 * t) +
1.0;
```

```ts
const moveDown = (ball) => (duration$) ">
duration$
.map(elasticOut)
.map(distance(300))
.do ((frame) "> {
ball.style.transform = 'translate3d(0,${frame]px,0)';
```

```ts
const balls = document.querySelectorAll('.ball');
Observable. from(balls)
.concatMap((ball, 1) =>
duration((1+ i) * 500).let(moveDown(ball))
```


Recap: Duration based animations

. Create a duration observable that emits values 0 to 1
. map it to a 0 to 1 percentage of distance if you want to use easing
functions
· Use simple multiplication to manage distance
. Try to use higher-order functions to promote reusability



Using what we've built to "tween"

```ts
const prevAndCurrent = (initialValue) => (source$)
source$.startWith(initialValue)
.bufferCount(2, 1);
```

```ts
const tween = (ms, easing) => (source$)
source$
.let(prevAndCurrent(0))
.switchMap(([p, n]) =>
duration(ms)
.map(easing)
.map(distance(n - p))
.map(v => n + v)
```

):



Using what we've built to "tween"

```ts
Observable.timer(0, 1000)
.map(t => t * 360 / 60)
.let(tween(900, elasticOut))
.subscribe(
dist => hand. style. transform = 'rotate(${dist}deg)'
```

)s


```ts
const prevAndcurrent = (initialValue) => (source$) m>
source$.startWith(initialValue)
.bufferCount(2, 1);
```

```ts
const tween = (ms, easing) => (source$) =>
source$
.let(prevAndCurrent(e))
.switchMap(([p, n]) =>
duration(ms)
.map(easing)
.map(distance(n - p))
.map(v => n + v)
```

```ts
Observable.timer(0, 1000)
.map(t => t * 360 / 60)
.let(tween(900, elasticOut))
.subscribe(
dist => hand.style.transform = 'rotate(${dist}deg)'
```

```ts
);
```

2


Animations with RxJS

. Observables are sets of values over time
. Animations are sets of values over time
. You need to deal with two forms of time
· Frames
. Duration/Velocity
. Use animationFrame scheduler and interval
. Use higher order functions to keep things reusable
. The rest is basic math and composition





## rxjs-schedulers-brian-troncone-ultimatecourses.txt

```ts
When to emit or subscribe
```

Schedulers

time based operations & operators

testing

observeOn

subscribeOn

synchronous execution


asynchronous execution

microtask for promise

Asynchronous Execution - requestAnimationFra

```ts
1 setTimeout(() => console.log('setTimeout'));
2 queueMicrotask(() => console.log('microtask'));
```

```ts
3 requestAnimationFrame(() => console.log('anim'));
4 console.log('first');
5 console.log('second');
```

// async
```ts
asyncScheduler.schedule(() => console.log('async'));
// async as soon as possible
queueMicrotask(() => console.log('microtask'));
```

schedule synchronously

```ts
queueScheduler.schedule(() =>{ // schedule additional tasks });
```


Scheduler as argument - manual scheduling of to async

```ts
1 of(1, 2, 3, asyncScheduler).subscribe(observer);
```

observeOn operator

// smoothe interval running on animationFrame
interval(20).pipe(
observeOn(animationFrameScheduler)
```ts
).subscribe(observer) ;
```

of with observeOn to make async

subscribeOn operator


of(1, 2, 3) .pipe(
subscribeOn(asyncScheduler)

```ts
).subscribe(observer) ;
```

AsyncScheduler is the default Scheduler with a delay (if you set a delay the scheduler is AsyncScheduler

Schedule task as if you used setTimeout(task, duration)

async scheduler schedules tasks asynchronously, by putting them on the JavaScript event loop queue. It is best used to delay tasks in time or to schedule tasks repeating in intervals.

If you just want to "defer" task, that is to perform it right after currently executing synchronous code ends (commonly achieved by setTimeout(deferredTask, 0)), better choice will be the asapScheduler scheduler.

// work, delay?, state?
asyncScheduler.schedule(
console.log('Hello World!')

```ts
console.log('sync');
```

pass state as an argumetn

// work, delay?, state?
asyncScheduler. schedule(
console.log,
2000,
'Hello World!'

```ts
console.log('sync');
```

-----
proof that of is operating sync
```ts
f(1,2,3).subscribe(observer);
console.log('sync');
```

---------
static operators allow you to parameterize with a scheduler

```ts
of(4,5,6, asyncScheduler).subscribe(observer);
or with delay
```

```ts
of(4,5,6, asyncScheduler, 3000).subscribe(observer);
-------
```

observeOn use a Scheduler anywhere in the operator chain
---------------------------------------------------------
of(4,5,6).pipe(
observeOn(asyncScheduler)
```ts
).subscribe(observer);
```

timing Subscription
-----------------------------------------------------------

works like a delay of 3000

```ts
). subscribe(observer);
```

of(4,5,6).pipe(
```ts
tap(val = console. log('from tap', val)),
subscribeon(asyncScheduler, 3000)
I
------------------------------
```

asyncScheduler works and effects like setTimeout -- executed in Macrotask

-------------------------------------------------------------------------------------
Defer execution with AsapScheduler - uses Microtask
------------------------------------------------------------------------------------

asyncScheduler. schedule(
console.log('asyncScheduler')
```ts
3);
Promise.resolve('from promise'). then(console.log)
console.log('synchronous console.log');
1.snch
2.from promise
3. asyncScheduler
```

----------
execute async but before other async tasks --> microtask

-----------------
asapScheduler schedules the first

2. asapScheduler.schedule(
console.log('asapScheduler')
```ts
3);
3. queueMicrotask
'from microtask'
```

1. console.log(

```ts
4. Promise.resolve('from promise'). then(console.log);
console.log('synchronous console.log');
```

--------------------------------

asyncScheduler		-  similar to setTimeout -- non blocking

asapScheduler		. similar to queueMicrotask or Promise.resolve but blocking when long running task range 1 100000
----------------------------


scheduling tasks before browser repaint (requestAnimationFrame)
------------------------------------------------------------------------------------------------------

manual scheduling ball position

// smooth moving down ball
```ts
const ball = document.getElementById('ball');
```

animationFrameScheduler.schedule(function(position)
```ts
	ball.style. transform = translate3d(0, ${position}px, 0) ;
```

	// recursivley call schedule with updated postion
	this.schedule(position + 1); I

}, 0, 0)

scheduling with rxjs internal schedulers using interval
------------------------------------------------------
interval(0, animationFrameScheduler).pipe(
takeWhile(val = val ≤ 300)
```ts
).subscribe(val = {
ball.style. transform = translate3d(0, ${val}px,
```

I-------------------------------------------------------

QueueScheduler to schedule task synchronously

proof that QueueScheduler schedules synchronoously

queueScheduler.schedule(() = {
```ts
console.log('first queue');
3);
console.log('sync');
```

--------------------------------



-------------------------------------



## rxjs-operator-grouping-10-utility.txt

he same with the utility operators:
Utility Operators
tap
delay
delayWhen
dematerialize
materialize
observeOn
subscribeOn
timeInterval
timestamp
timeout
timeoutWith
toArray


ChatGPT said:
Below is a semantic classification of RxJS utility operators, organized by their core ROLE in a stream’s lifecycle—whether introducing side-effects, controlling scheduling or timing, converting between notification types, annotating with temporal metadata, enforcing timeouts, or collecting emissions. Each group lists the canonical TypeScript signature and a concise description.

1. Side-Effect Injection
Introduce impure actions (logging, debugging) without altering values or stream shape.

tap

ts
Copy
Edit
```ts
tap<T>(nextOrObserver?: Partial<Observer<T>> \| ((value: T) => void), 
       error?: (e: any) => void, 
       complete?: () => void): OperatorFunction<T, T>
Peeks at each emission (and/or error/completion) to perform side-effects, then re-emits the original values unchanged.
```

2. Scheduling & Delay Control
Shift emission timing or defer values based on a scheduler or selector.

delay

ts
Copy
Edit
delay<T>(delay: number \| Date, scheduler?: SchedulerLike): OperatorFunction<T, T>
Delays each emission by a fixed delay (milliseconds or until a Date).

delayWhen

ts
Copy
Edit
```ts
delayWhen<T>(delayDurationSelector: (value: T, index: number) => ObservableInput<any>, 
             subscriptionDelay?: ObservableInput<any>): OperatorFunction<T, T>
Defers each value until the inner Observable returned by delayDurationSelector emits; optionally delays the initial subscription.
```

3. Scheduler Affinity
Control where (on which Scheduler) subscriptions and notifications occur.

subscribeOn

ts
Copy
Edit
subscribeOn<T>(scheduler: SchedulerLike, delay?: number): OperatorFunction<T, T>
Schedules the act of subscribing to the source on the given scheduler.

observeOn

ts
Copy
Edit
observeOn<T>(scheduler: SchedulerLike, delay?: number): OperatorFunction<T, T>
Shifts downstream notifications (next, error, complete) onto the specified scheduler.

4. Notification Conversion
Switch between raw values and their Notification representation.

materialize

ts
Copy
Edit
materialize<T>(): OperatorFunction<T, Notification<T>>
Converts each emission, error, and completion into a Notification object (next with kind 'N', error 'E', complete 'C').

dematerialize

ts
Copy
Edit
dematerialize<T>(): OperatorFunction<Notification<T>, T>
Interprets a stream of Notification<T> and re-emits them as actual next, error, or complete signals on the output.

5. Temporal Metadata Annotation
Augment each emission with timing information.

timestamp

ts
Copy
Edit
timestamp<T, R = Timestamp<T>>(scheduler?: SchedulerLike): OperatorFunction<T, Timestamp<T>>
Attaches a { value: T; timestamp: number } to each emission, where timestamp is scheduler.now().

timeInterval

ts
Copy
Edit
timeInterval<T>(scheduler?: SchedulerLike): OperatorFunction<T, TimeInterval<T>>
Emits { value: T; interval: number }, where interval is the time elapsed since the previous emission.

6. Timeout Enforcement
Terminate or switch streams if emissions take too long.

timeout

ts
Copy
Edit
timeout<T>(due: number \| Date \| TimeoutConfig): MonoTypeOperatorFunction<T>
Throws a TimeoutError if the source fails to emit within the specified due period (or before a Date/config).

timeoutWith

ts
Copy
Edit
timeoutWith<T>(due: number \| Date \| TimeoutConfig, 
              withObservable: ObservableInput<T>, 
              scheduler?: SchedulerLike): OperatorFunction<T, T>
```ts
Upon timeout, unsubscribes from the source and subscribes to withObservable instead of erroring.
```

7. End-of-Stream Collection
Gather all emissions into a single array upon completion.

toArray

ts
Copy
Edit
toArray<T>(): OperatorFunction<T, T[]>
Buffers every next in an array and emits that array once, when the source completes.

Summary Table

Group	Core Role	Operators
1. Side-Effect Injection	Impurity for logging/debugging	tap
2. Scheduling & Delay	Defer or shift emissions	delay, delayWhen
3. Scheduler Affinity	Control subscription/notification scheduler	subscribeOn, observeOn
4. Notification Conversion	Materialize/dematerialize signals	materialize, dematerialize
5. Temporal Metadata	Annotate with timestamp or inter-emission interval	timestamp, timeInterval
```ts
6. Timeout Enforcement	Enforce or recover from slow streams	timeout, timeoutWith
7. End-of-Stream Collection	Buffer all values into an array upon completion	toArray
This taxonomy aligns each utility operator with its fundamental role—whether you need to instrument side-effects, orchestrate timing, switch execution contexts, transform notification types, annotate with temporal data, enforce deadlines, or collect emissions at the stream’s end.
```




## rxjs-09-08-helpWith.txt


```ts
Let's now move on to the Utility Operators and create a custom operator called helpWith. This operator will encapsulate various utility strategies such as tap, delay, timeout, subscribeOn, and others into a single API. As with the previous categories, we’ll define a UtilityStrategy type for strong typing and use TypeScript to ensure autocomplete and type safety.
```

Operators to Include:
Here are the common utility operators that we’ll encapsulate in helpWith:

tap: Performs side effects without modifying the stream.
delay: Delays emissions by a specified time.
timeout: Errors if no values are emitted within a specified time.
subscribeOn: Schedules when the subscription happens on a specified scheduler.
observeOn: Specifies the scheduler on which values are emitted to subscribers.
toArray: Collects all emitted values into an array and emits them as a single array.
Step-by-Step Approach:
1. Define UtilityStrategy Type
Each utility strategy will have:

name: The name of the strategy (e.g., 'tap', 'delay').
description: A brief explanation of what the strategy does.
```ts
returnType: The type of the Observable returned after applying the utility.
typescript
Code kopieren
type UtilityStrategy<T> =
  | { name: 'tap'; description: string; returnType: Observable<T> }
  | { name: 'delay'; description: string; returnType: Observable<T> }
  | { name: 'timeout'; description: string; returnType: Observable<T> }
  | { name: 'subscribeOn'; description: string; returnType: Observable<T> }
  | { name: 'observeOn'; description: string; returnType: Observable<T> }
  | { name: 'toArray'; description: string; returnType: Observable<T[]> };
In this type:
```

```ts
T represents the type of the values emitted by the source Observable.
2. Implement the helpWith Operator
The helpWith function will accept a utility strategy and any required arguments (e.g., delay time, scheduler), and it will return the appropriate Observable type.
```

Here’s the implementation:

typescript
Code kopieren
```ts
import { Observable, tap, delay, timeout, subscribeOn, observeOn, toArray } from 'rxjs';
import { SchedulerLike } from 'rxjs';
```

function helpWith<T>(strategy: UtilityStrategy<T>['name'], ...args: any[]): UtilityStrategy<T>['returnType'] {
  switch (strategy) {
    case 'tap':
```ts
      return tap(args[0]) as UtilityStrategy<T>['returnType'];
    case 'delay':
      return delay(args[0]) as UtilityStrategy<T>['returnType'];
    case 'timeout':
      return timeout(args[0]) as UtilityStrategy<T>['returnType'];
    case 'subscribeOn':
      return subscribeOn(args[0] as SchedulerLike) as UtilityStrategy<T>['returnType'];
    case 'observeOn':
      return observeOn(args[0] as SchedulerLike) as UtilityStrategy<T>['returnType'];
    case 'toArray':
      return toArray() as UtilityStrategy<T>['returnType'];
    default:
      throw new Error(`Unknown strategy: ${strategy}`);
  }
}
3. Usage Examples
Here’s how you can use helpWith to apply different utility strategies.
```

tap: Perform side effects without modifying the stream.

typescript
Code kopieren
```ts
const tap$ = helpWith('tap', (value: number) => console.log(`Side effect: ${value}`));
tap$(of(1, 2, 3)).subscribe(console.log);
// Output: Side effect: 1, 1, Side effect: 2, 2, Side effect: 3, 3
delay: Delay emissions by a specified time.
```

typescript
Code kopieren
```ts
const delay$ = helpWith('delay', 1000);  // Delay by 1000ms
delay$(of(1, 2, 3)).subscribe(console.log);
// Output (after 1 second): 1, 2, 3
timeout: Error if no values are emitted within the specified time.
```

typescript
Code kopieren
```ts
const timeout$ = helpWith('timeout', 2000);  // Error if no values after 2000ms
timeout$(of(1, 2, 3).pipe(delay(3000))).subscribe({
  error: (err) => console.error(err.message),
});
// Output: Error: Timeout has occurred
subscribeOn: Specify the scheduler for subscriptions.
```

typescript
Code kopieren
```ts
const subscribeOn$ = helpWith('subscribeOn', asyncScheduler);
subscribeOn$(of(1, 2, 3)).subscribe(console.log);
// Output: 1, 2, 3 (subscription happens on async scheduler)
observeOn: Specify the scheduler for value emissions.
```

typescript
Code kopieren
```ts
const observeOn$ = helpWith('observeOn', asyncScheduler);
observeOn$(of(1, 2, 3)).subscribe(console.log);
// Output: 1, 2, 3 (emitted on async scheduler)
toArray: Collect all emitted values into an array.
```

typescript
Code kopieren
```ts
const toArray$ = helpWith('toArray');
toArray$(of(1, 2, 3)).subscribe(console.log);
// Output: [1, 2, 3]
4. Expanded UtilityStrategy Type with Descriptions
To enhance the developer experience, we can add descriptions to each strategy, providing useful documentation during autocompletion.
```

typescript
Code kopieren
```ts
type UtilityStrategy<T> =
  | { name: 'tap'; description: 'Performs side effects for each value emitted by the source Observable without modifying it.'; returnType: Observable<T> }
  | { name: 'delay'; description: 'Delays the emission of values by a specified time.'; returnType: Observable<T> }
  | { name: 'timeout'; description: 'Errors if no values are emitted within a specified time period.'; returnType: Observable<T> }
  | { name: 'subscribeOn'; description: 'Specifies the scheduler to be used for subscribing to the source Observable.'; returnType: Observable<T> }
  | { name: 'observeOn'; description: 'Specifies the scheduler on which values are emitted to subscribers.'; returnType: Observable<T> }
  | { name: 'toArray'; description: 'Collects all source values and emits them as an array when the source completes.'; returnType: Observable<T[]> };
Final Thoughts:
By consolidating the Utility Operators under helpWith, we provide a unified API that simplifies applying common utility functions in RxJS, with strong typing and helpful descriptions.
```

Benefits:
```ts
Strong Typing: TypeScript enforces the correct usage of utility strategies, ensuring type safety.
Improved Developer Experience: Descriptions in IDEs make it easier to understand what each utility operator does.
Consistency: All utility logic is encapsulated in helpWith, offering a consistent and easy-to-use API.
```




## rxjs-observeOn-alexander-poshtaruk.txt

RxJS: applying asyncScheduler as an argument vs with observeOn operator
If you are not familiar with Schedulers in RxJS, there is a short overview in my article about queueScheduler. In short — asyncScheduler allows you emit each value in a separate macrotask (in terms of browser event-loop queue tasks). If you want to find out more about how the event-loop works — watch this wonderful video and read this great article.

If you want to apply a scheduler to an observable sequence you can do that in two ways:

```ts
Some factory functions (like of, from, range, etc) have an optional SchedulerLike param. Like this:
```


 range description on rxjs-dev.firebaseapp.com

For example:

of(1,2,3, asyncScheduler)
2. You can apply it with the observeOn operator:

For example:

of(1,2,3).pipe(observeOn(asyncScheduler))
Both of these solutions make each separate data emission happen in a separate macrotask (so each emission is queued in the browser event-loop macrotasks queue).

But, they do that in a slightly different ways. Usually, you don’t have to worry about it, but in some specific cases this difference can be important.

Let’s review how each solution works in detail:

Argument scheduler
```ts
of(1,2,3, asyncScheduler).subscribe(console.log)
Steps:
```

of emits the first value according to the scheduler (the next macrotask in this example)
It puts the next value to the scheduler queue (another macrotask)
Steps 1 and 2 are repeated with each of the next emissions.
Since only next value emission is scheduled in the browser event-loop queue, theoretically there is possibility that other macrotasks can run between the values being produced.

What about the observeOn way?
```ts
of(1,2,3).pipe(observeOn(asyncScheduler)).subscribe(console.log)
Steps:
```

1. of produces all the values, they are buffered by the observeOn operator.

2. observeOn schedules all values, but separately with the specified Scheduler (separate macrotask in example) and puts the respective tasks in the event-loop queue.

This means that all the emission tasks are put into the event-loop queue one after another, so it isn’t possible for other tasks to run between them.

You can check these statements in a codepen.

Here is our code for the argument scheduler:

```ts
let Rx = window['rxjs'];
const {of,
       queueScheduler,
       asapScheduler,
       asyncScheduler,
       animationFrameScheduler
      } = Rx;
const {observeOn, tap} = Rx.operators;
console.clear();
```

```ts
setTimeout(() => console.log('It will runs just after this Macrotask'))
```

```ts
 let source$ = of(1, 2, 3, asyncScheduler).pipe(
   tap((v) => console.log('tap ', v))
 )
```

```ts
source$.subscribe((v) => {
  console.log('Value ', v);
  Promise.resolve().then(() => console.log('Microtask value ', v));
  setTimeout(() => console.log('MAcrotask value ', v), 0);
});
Argument scheduler gist
```

In the subscription handler I use console.log to print the value for the current macrotask. Also Promise.resolve.then is used to print the value in the microtask just after the current macrotask. And finally, setTimeout prints the value in another macrotask according to the event-loop queue order.

And this is its output:



OK, so what do we have here? Macrotask value 1 is printed after Microtask value 2. So what? This means that before of observable did the first emission, it had already scheduled the next emission in event-loop queue.

Packtpub.com and I prepared a whole RxJS course with many other details of how you can solve your every-day developer’s tasks with this amazing library. It can be interesting for beginners but also contains advanced topics. Take a look!

```ts
OK, now let’s run the code with asyncScheduler applied by the observeOn operator:
```

```ts
let Rx = window['rxjs'];
const {of,
       queueScheduler,
       asapScheduler,
       asyncScheduler,
       animationFrameScheduler
      } = Rx;
const {observeOn, tap} = Rx.operators;
console.clear();
```

```ts
setTimeout(() => console.log('It will runs just after this Macrotask'))
```

```ts
let source$ = of(1, 2, 3).pipe(
   tap((v) => console.log('tap ', v)),
   observeOn(asyncScheduler)
 )
```

```ts
source$.subscribe((v) => {
  console.log('Value ', v);
  Promise.resolve().then(() => console.log('Microtask value ', v));
  setTimeout(() => console.log('MAcrotask value ', v), 0);
});
 Scheduler with ObserveOn operator gist
```

Now the output is a bit different:



```ts
The first of observable emitted all the values. Then observeOn scheduled all the emissions in separate macrotasks and put them in the event-loop queue. That’s why all the setTimeout log outputs from the subscription handler run at the very end — because the event loop queue already contained the scheduled tasks from ‘observeOn’.
```

Conclusion
Applying a scheduler as a factory function argument is much more CPU/memory resource efficient if the number of emitted values is substantial. So if you plan to apply asyncScheduler to such expression like

```ts
range(0, 1e10).pipe(tap(v => doSomething(v))) 
you definitely should prefer to applying it as a range argument.
```

// non-efficient
range(0, 1e10).pipe(
```ts
  tap(v => doSomething(v)), 
  observeOn(asyncScheduler)
)
// efficient
range(0, 1e10, asyncScheduler).pipe(
  tap(v => doSomething(v))
)
I hope you enjoyed this article. Please leave comments with your personal use-cases of RxJS schedulers!
```

Like this article? Let’s keep in touch on Twitter.

```ts
Starting from section 4 of my RxJS video course advances staff is reviewed — so if you familiar with RxJS already — you can find somethi
```




## rxjs-schedulers-michael-hladky.txt

Code

of(42)
```ts
.subscribe(() => console.log('observable'));
```

requestAnimationFrame(
```ts
() => console.log('1 animation frame'));
```

```ts
setTimeout(() =>
console.log('2 macro task (timeout)'), 0);
```

```ts
Promise.resolve().then(() =>
console.log( '3 micro task (promise)'));
```

```ts
console.log( '4 sync task');
```

Console

// observable
// 4 sync task
// 3 micro task (promise)
// 2 macro task (timeout)
// 1 animation frame

-----------

Code

of(42).pipe(observeOn(async))
```ts
.subscribe(() => console.log( 'observable'));
```

requestAnimationFrame(
```ts
() => console.log( '1 animation frame'));
```

setTimeout(() >
```ts
console.log( '2 macro task (timeout)'), 0);
Promise.resolve().then(() >
console.log( '3 micro task (promise)"));
```

```ts
console.log( '4 sync task');
```

Console

// 4 sync task
// 3 micro task (promise)
// observable
// 2 macro task (timeout)
// 1 animation frame

-------

Agenda

- Responsibilities of a scheduler

- Basic usage

- Types of Schedulers

- Major internal building blocks

- Manual scheduling

What are the responsibilities of a scheduler?

Logic that helps parametrize
where when and how work is
executed.

A scheduler has:

· execute work
· control the order of work
· Schedules work in time

Execution
Context

Execution
Policy

Clock

Schedulers control the execution context
in which work takes place.

In JavaScript we can run:

· Sync Tasks
· Micro Tasks -> setTimeout()
· Macro Tasks -> Promise()
· AnimationFrame -> animationFrame

Controlling execution context

of().pipe(observeOn(asyncScheduler))
```ts
.subscribe( _= > console.log('observable'));
```

The execution policy of a scheduler is
responsible for the order of scheduled
actions.

Actions are stored in an array

Control the order in which work is executed

```ts
class Scheduler {
constructor(private SchedulerAction: typeof Action);
```

```ts
public actions: Array<SchedulerAction<any>> = [];
```

```ts
public flush(action: SchedulerAction<any>): void;
```

}


If a scheduler has to schedule an action
at a specific time it needs a clock.

A scheduler needs notion of time

```ts
class Scheduler {
```

```ts
constructor ( now: () => number) {
this.now = now;
```

```ts
private now(): number;
```

}

controlling execution context inside the operator
-------------------------------------------------
Controlling execution context

range (0,42)
.pipe (observeOn (queueScheduler) )
```ts
.subscribe (console.log) ;
```

of(42)
.pipe (subscribeOn (asapScheduler) )
```ts
.subscribe (console.log) ;
```

interval(1000, asyncScheduler)
```ts
.subscribe (console.log) ;
```

interval(0, animationFrameScheduler)
```ts
.subscribe (console.log) ;
```

Types of scheduler

Operator Schedulers - schedule work - emission of data

Queue
Scheduler

Async
Scheduler

Asap
Scheduler

Animation
Frame
Scheduler

Sync queue

Micro-Task

Macro-Task

Paint Event

Helper Schedulers
-------------------------------------------------------------
VirtualTime
Scheduler

Eliminates Time

Test
Scheduler

Helpers for Tests


The internal building
blocks of schedulers

- Scheduler
- Action
- Work
- Subscription

A scheduler
schedule/execute work
over actions

At a specific time in a
controlled execution
context

Work? Just something that is executable ...

Work

```ts
(state) => {
console.log('state: ',state);
```

Action - Defines the execution context of work

Action

Work

The schedule method:

· Executes work (in an execution context)

an Action has a schedule method
```ts
you can subscribe/unsubscribe
```

```ts
// like .subscribe () of an observable
const sub = queueScheduler
.schedule(work, delay, state);
```

```ts
sub.unsubscribe();
```

How to use a scheduler?

· Get an instance of Scheduler
· Create work to schedule (just a function)
· Use the .schedule(work, delay, state) method
to schedule the created work with a certain state

// setup scheduler manually
```ts
const scheduler = new
QueueScheduler (QueueAction);
```

// use predefined
```ts
const scheduler = queueScheduler
I| asyncScheduler || asapScheduler
animationFrameScheduler;
```


```ts
const delay = 0
const state = 42;
const work = (state) => {
console.log('initialState:', state);
```

```ts
};
```

```ts
queue.schedule(work, delay, state);
```

A scheduler controls time order and context

Different schedulers for different tasks

Delay forces to fall back to asyncScheduler
Can also be used manually




## rxjs-scheduling-microsoft-blog.txt

A scheduler controls when a subscription starts and when notifications are published. It consists of three components. It is first a data structure. When you schedule for tasks to be completed, they are put into the scheduler for queueing based on priority or other criteria. It also offers an execution context which denotes where the task is executed (e.g., in the thread pool, current thread, or in another app domain). Lastly, it has a clock which provides a notion of time for itself (by accessing the Now property of a scheduler). Tasks being scheduled on a particular scheduler will adhere to the time denoted by that clock only.

```ts
Schedulers also introduce the notion of virtual time (denoted by the VirtualScheduler type), which does not correlate with real time that is used in our daily life. For example, a sequence that is specified to take 100 years to complete can be scheduled to complete in virtual time in a mere 5 minutes. This will be covered in the Testing and Debugging Observable Sequences topic.
```

Scheduler Types
```ts
The various Scheduler types provided by Rx all implement the IScheduler interface. Each of these can be created and returned by using static properties of the Scheduler type. The ImmediateScheduler (by accessing the static Immediate property) will start the specified action immediately. The CurrentThreadScheduler (by accessing the static CurrentThread property) will schedule actions to be performed on the thread that makes the original call. The action is not executed immediately, but is placed in a queue and only executed after the current action is complete. The DispatcherScheduler (by accessing the static Dispatcher property) wills schedule actions on the current Dispatcher, which is beneficial to Silverlight developers who use Rx. Specified actions are then delegated to the Dispatcher.BeginInvoke() method in Silverlight. NewThreadScheduler (by accessing the static NewThread property) schedules actions on a new thread, and is optimal for scheduling long running or blocking actions. TaskPoolScheduler (by accessing the static TaskPool property) schedules actions on a specific Task Factory. ThreadPoolScheduler (by accessing the static ThreadPool property) schedules actions on the thread pool. Both pool schedulers are optimized for short-running actions.
```

Using Schedulers
```ts
You may have already used schedulers in your Rx code without explicitly stating the type of schedulers to be used. This is because all Observable operators that deal with concurrency have multiple overloads. If you do not use the overload which takes a scheduler as an argument, Rx will pick a default scheduler by using the principle of least concurrency. This means that the scheduler which introduces the least amount of concurrency that satisfies the needs of the operator is chosen.  For example, for operators returning an observable with a finite and small number of messages, Rx calls Immediate.  For operators returning a potentially large or infinite number of messages, CurrentThread is called. For operators which use timers, ThreadPool is used.
```

Because Rx uses the least concurrency scheduler, you can pick a different scheduler if you want to introduce concurrency for performance purpose, or when you have a thread-affinity issue.  An example of the former is that when you do not want to block a particular thread, in this case, you should use ThreadPool.  An example of the latter is that when you want a timer to run on the UI, in this case, you should use Dispatcher. To specify a particular scheduler, you can use those operator overloads that take a scheduler, e.g., Timer(TimeSpan.FromSeconds(10), Scheduler.DispatcherScheduler()).

In the following example, the source observable sequence is producing values at a frantic pace. The default overload of the Timer operator would place OnNext messages on the ThreadPool.


Copy
```ts
Observable.Timer(Timespan.FromSeconds(0.01))
          .Subscribe(…);
This will queue up on the observer quickly. We can improve this code by using the ObserveOn operator, which allows you to specify the context that you want to use to send pushed notifications (OnNext) to observers. By default, the ObserveOn operator ensures that OnNext will be called as many times as possible on the current thread. You can use its overloads and redirect the OnNext outputs to a different context. In addition, you can use the SubscribeOn operator to return a proxy observable that delegates actions to a specific scheduler. For example, for a UI-intensive application, you can delegate all background operations to be performed on a scheduler running in the background by using SubscribeOn and passing to it a ThreadPoolScheduler. To receive notifications being pushed out and access any UI element, you can pass an instance of the DispatcherScheduler to the ObserveOn operator.
```

The following example will schedule any OnNext notifications on the current Dispatcher, so that any value pushed out is sent on the UI thread. This is especially beneficial to Silverlight developers who use Rx.


Copy
```ts
Observable.Timer(Timespan.FromSeconds(0.01))
          .ObserveOn(Scheduler.DispatcherScheduler)
          .Subscribe(…);
Instead of using the ObserveOn operator to change the execution context on which the observable sequence produces messages, we can create concurrency in the right place to begin with. As operators parameterize introduction of concurrency by providing a scheduler argument overload, passing the right scheduler will lead to fewer places where the ObserveOn operator has to be used. For example, we can unblock the observer and subscribe to the UI thread directly by changing the scheduler used by the source, as in the following example. In this code, by using the Timer overload which takes a scheduler, and providing the Scheduler.Dispatcher instance, all values pushed out from this observable sequence will originate on the UI thread.
```


Copy
```ts
Observable.Timer(Timespan.FromSeconds(0.01), Scheduler.DispatcherScheduler)
          .Subscribe(…);
You should also note that by using the ObserveOn operator, an action is scheduled for each message that comes through the original observable sequence. This potentially changes timing information as well as puts additional stress on the system. If you have a query that composes various observable sequences running on many different execution contexts, and you are doing filtering in the query, it is best to place ObserveOn later in the query. This is because a query will potentially filter out a lot of messages, and placing the ObserveOn operator earlier in the query would do extra work on messages that would be filtered out anyway. Calling the ObserveOn operator at the end of the query will create the least performance impact.
```

```ts
Another advantage of specifying a scheduler type explicitly is that you can introduce concurrency for performance purpose, as illustrated by the following code.
```


Copy
seq.GroupBy(...)
```ts
        .Select(x=>x.ObserveOn(Scheduler.NewThread))
        .Select(x=>expensive(x))  // perform operations that are expensive on resources
```





## rxjs-source-operator-range-explanation.txt

```ts
export function executeSchedule(
  parentSubscription: Subscription,
  scheduler: SchedulerLike,
  work: () => void,
  delay = 0,
  repeat = false
): Subscription | void {
```

parentSubscription: 
A Subscription object that manages the lifecycle of the scheduled task.

scheduler: 
```ts
An object implementing the SchedulerLike interface, responsible for scheduling tasks.
```

work: 
A function representing the task to be executed.

delay: 
An optional delay (default is 0) before the task is executed.

repeat: 
A boolean indicating whether the task should be repeated.

if (!parentSubscription.closed) {
```ts
  const scheduleSubscription = scheduler.schedule(function (this: SchedulerAction<any>) {
    work();
    if (repeat) {
      parentSubscription.add(this.schedule(null, delay));
    } else {
      this.unsubscribe();
    }
  }, delay);
```

```ts
  parentSubscription.add(scheduleSubscription);
```

  if (!repeat) {
```ts
    return scheduleSubscription;
  }
}
```

Check if parentSubscription is Closed:

The function first checks if the parentSubscription is closed. If it is closed, the function does nothing.
Schedule the Task:

```ts
const scheduleSubscription = scheduler.schedule(function (this: SchedulerAction<any>) {
  work();
  if (repeat) {
    parentSubscription.add(this.schedule(null, delay));
  } else {
    this.unsubscribe();
  }
}, delay);
```

Workspace
Certainly! Let's break down the executeSchedule function step by step:

Function Signature
parentSubscription: A Subscription object that manages the lifecycle of the scheduled task.
```ts
scheduler: An object implementing the SchedulerLike interface, responsible for scheduling tasks.
work: A function representing the task to be executed.
delay: An optional delay (default is 0) before the task is executed.
repeat: A boolean indicating whether the task should be repeated.
Function Body
Explanation
Check if parentSubscription is Closed:
```

The function first checks if the parentSubscription is closed. If it is closed, the function does nothing.
Schedule the Task:

The scheduler.schedule method is called to schedule the work function with the specified delay.
Inside the scheduled function:
The work function is executed.
If repeat is true, the task is rescheduled by calling this.schedule(null, delay) and adding the new subscription to the parentSubscription.
If repeat is false, the current subscription is unsubscribed by calling this.unsubscribe().
Add the Scheduled Subscription to parentSubscription:


The scheduleSubscription is added to the parentSubscription to manage its lifecycle.
Return the Subscription if Not Repeating:

if (!repeat) {
```ts
  return scheduleSubscription;
}
```


If repeat is false, the function returns the scheduleSubscription. This allows the caller to manage the subscription if needed.

Summary
---------------------
The executeSchedule function schedules a task to be executed after a specified delay using a given scheduler. 
It manages the lifecycle of the scheduled task using a parentSubscription. 
If the task is set to repeat, it reschedules itself after each execution. 
If not, it unsubscribes after the first execution and returns the subscription.

This function is useful for scheduling tasks that need to be 
executed periodically or after a delay, with proper management 
of their lifecycle to avoid memory leaks or unintended behavior.


























## rxjs-operator-list-timing-operators-bdd.txt

---------------------------------------------------------------------------------
Feature: Timing the emission of source values
---------------------------------------------------------------------------------

Scenario 01  Delaying values for a timespan, no values are lost
	 delay
	 delayWhen

Scenario 02: Debouncing values for a timespan, no values are lost
	debounce
	debounceTime

Scenario 03: Auditing
	audit
	auditTime

Scenario 04 : Throttling
	throttle
	throttleTime

Scenario 05: Windowing
```ts
	It's like buffer, but emits a nested Observable instead of an array.
	windowWhen
	windowCount
	windowToggle
	windowTime
	window
```

Scenario 06: Buffering
```ts
	Buffers the source Observable values until closingNotifier emits.
	buffer
	bufferWhen
	bufferTime
```

Scenario 07: Sampling
	sample
	sampleTime


Scenario 01: Delaying values for a timespan, no values are lost
---------------------------------------------------------------------------------

Scenario 01: delay
---------------------------
  Given a source observable that emits values
  When the delay operator is applied with a delay duration
  Then the output should emit each value after the specified delay

  Example:
    Given:
      ```
```ts
      const source = of(1, 2, 3);
      const delayDuration = 1000; // 1 second
      ```
    When:
      ```
      const delayed = source.pipe(delay(delayDuration));
      ```
    Then:
      The output should emit `1, 2, 3` each after a 1 second delay
```



Scenario: delayWhen
---------------------------
  Given a source observable that emits values
  When the delayWhen operator is applied with a delay selector function
  Then the output should emit each value after the delay selector observable emits

  Example:
    Given:
      ```
```ts
      const source = of(1, 2, 3);
      const delaySelector = val => timer(val * 1000); // delay based on value
      ```
    When:
      ```
      const delayed = source.pipe(delayWhen(delaySelector));
      ```
    Then:
      The output should emit `1` after 1 second, `2` after 2 seconds, and `3` after 3 seconds
```




## 07 RxJs Scheduler Details (audio-extractor.net)-text.txt

Transcribed with Cockatoo


A scheduler in RxJS controls when a subscription starts and when notifications are delivered. It consists of three components. Data structure. A scheduler is a data structure that knows how to store and queue tasks based on priority or other criteria. Execution context. A scheduler is an execution context. 

It denotes where and when the task is executed, for example, immediately, or in another callback mechanism such as setTimeout or process . nextTick, or the animation frame. Virtual Clock. A scheduler has a virtual clock. It provides a notion of time by a getter method now on the scheduler. Tasks being scheduled on a particular scheduler will adhere only to the time denoted by that clock. 

Schedulers provide an abstraction that allows work to be scheduled to run, possibly in the future, without the calling code needing to be aware of the mechanism used to schedule the work. RxJS has a scheduler for each of these items. QScheduler executes tasks synchronously. ASAP scheduler schedules on the microtask queue. Async scheduler schedules on the macrotask queue.


Transcribed with Cockatoo




## rxjs-mostjs-types.txt

// mostjs core
----------------------------------------------------------------------------------

// An instant in time.  This can be wall-clock time
// or a virtual time, depending on the particular Scheduler
// in use
```ts
export type Time = number;
```

/**
 * A Clock represents a source of the current time
 */
```ts
export interface Clock {
  now (): Time
}
```

```ts
export interface Stream<A> {
  _T?: A
  run (sink: Sink<A>, scheduler: Scheduler): Disposable
}
```

```ts
export interface Sink<A> {
  event(time: Time, value: A): void
  end(time: Time): void
  error(time: Time, err: Error): void
}
```

/**
 * Interface of a resource that can be disposed
 */
```ts
export interface Disposable {
  dispose(): void
}
```

/**
 * Delay time offset
 */
```ts
export type Delay = number;
```

/**
 * Span of time between time instants
 */
```ts
export type Period = number;
```

/**
 * Relative offset between two clocks / schedulers
 */
```ts
export type Offset = number
```

```ts
export interface Scheduler {
  currentTime(): Time
  scheduleTask (offset: Offset, delay: Delay, period: Period, task: Task): ScheduledTask
  relative(offset: Offset): Scheduler
  cancel(task: ScheduledTask): void
```

  /**
   * @deprecated
   */
```ts
  cancelAll(predicate: (task: ScheduledTask) => boolean): void
}
```

/**
 * Opaque handle vended by some platform-specific functions, like setTimeout.
 */
```ts
export type Handle = any;
```

```ts
export interface Timer {
  now(): Time
  setTimer(f: () => any, delayTime: Delay): Handle
  clearTimer(timerHandle: Handle): void
}
```

/**
 * Run a ScheduledTask
 */
```ts
export type TaskRunner = (st: ScheduledTask) => any;
```

```ts
export interface Timeline {
  add(scheduledTask: ScheduledTask): void
  remove(scheduledTask: ScheduledTask): boolean
  // @deprecated
  removeAll(f: (scheduledTask: ScheduledTask) => boolean): void
  isEmpty(): boolean
  nextArrival(): Time
  runTasks(time: Time, runTask: TaskRunner): void
}
```

```ts
export interface Task {
  run(time: Time): void
  error(time: Time, e: Error): void
  dispose(): void
}
```

```ts
export interface ScheduledTask {
  task: Task
  run(): void
  error(err: Error): void
  dispose(): void
}
```



## Module-07-RxJS-in-Action.txt

Module 7: RxJS in Action

Lesson 7.1: Creating and Using Observables
-----------------------------------------------------------
Defining simple Observables in RxJS

Hot vs Cold Observables: Understanding the difference

```ts
Creating Observables using new Observable(), of(), from(), etc.
```


Lesson 7.2: Using Operators with Observables
-----------------------------------------------------------
Mapping, filtering, and reducing streams

Handling errors and completing Observables

Combining multiple Observables



Lesson 7.3: Working with Schedulers
-----------------------------------------------------------
What is a Scheduler in RxJS?

Managing concurrency with RxJS Schedulers

asyncScheduler, queueScheduler, and animationFrameScheduler

When to use Schedulers in your RxJS code



## rxjs-time-related-functions-and-operators.txt

API (13)

TimeoutInfo

VirtualTimeScheduler C

Timelnterval

TimeoutError

Timestamp

AjaxTimeoutError


TimeoutConfig

TimestampProvider

operators
------------------
timelnterval()

timeoutWith()

timestamp()
timeout()

timer()


