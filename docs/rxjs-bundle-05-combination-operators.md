# combination operators

=== RxJS Bundle 05: Combination & Joining ===
Files: 8

* rxjs-09-03-combinewWith.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-09\custom-generic-operators\rxjs-09-03-combinewWith.txt)
* rxjs-operator-algebra-hladky-ngindia-2019.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_course-v2\operators\_operator_grouping_chatgpt\rxjs-operator-algebra-hladky-ngindia-2019.txt)
* rxjs-operator-list-combination-operators-bdd.txt  (C:\Users\HP\Learning-Local\RxJs\_textfiles\rxjs\rxjs-operator-list-combination-operators-bdd.txt)
* rxjs-operator-grouping-02-combing.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_course-v2\operators\_operator_grouping_chatgpt\rxjs-operator-grouping-02-combing.txt)
* rxjs-joining-operators.txt  (C:\Users\HP\Learning-Local\RxJs\_Projects\Rxjs-operator-classification\rxjs-joining-operators.txt)
* rxjs-joining-operators-1.txt  (C:\Users\HP\Learning-Local\RxJs\_Projects\Rxjs-operator-classification\rxjs-joining-operators-1.txt)
* rxjs-101-sequence-operators.txt  (C:\Users\HP\Learning-Local\RxJs\Rxjs-101-operators\rxjs-101-sequence-operators.txt)
* rxjs-concating-operators.txt  (C:\Users\HP\Learning-Local\RxJs\_Projects\Rxjs-operator-classification\rxjs-concating-operators.txt)



## rxjs-09-03-combinewWith.txt

```ts
let's go on with the combination operator the same way with the other ones, name the custom operator: 'combineWith'
ChatGPT:
```

```ts
Great! Now, let’s move on to the Combination Operators and create a custom operator called combineWith, similar to how we handled createWith and mapWith. This operator will encapsulate various RxJS combining strategies like combineLatest, concat, merge, forkJoin, and others into a single, flexible API. We'll also define a CombinationStrategy type for strong typing, just like we did for the previous operators.
```

Operators to Include:
Here are some common combination operators that will be encapsulated by combineWith:

combineLatest: Combines multiple Observables and emits the latest values.
concat: Concatenates multiple Observables in order.
```ts
merge: Merges multiple Observables into one Observable.
forkJoin: Combines the last values from multiple Observables.
race: Emits values from the first Observable to emit.
zip: Combines multiple Observables by emitting values in parallel (pairing values from each Observable).
Step-by-Step Approach:
1. Define CombinationStrategy Type
Each combination strategy will have:
```

name: The name of the strategy (e.g., 'combineLatest', 'concat').
description: A brief explanation of what the strategy does.
```ts
returnType: The type of the combined Observable, inferred based on the operator.
typescript
Code kopieren
type CombinationStrategy<T, R = any> =
  | { name: 'combineLatest'; description: string; returnType: Observable<R[]> }
  | { name: 'concat'; description: string; returnType: Observable<R> }
  | { name: 'merge'; description: string; returnType: Observable<R> }
  | { name: 'forkJoin'; description: string; returnType: Observable<R[]> }
  | { name: 'race'; description: string; returnType: Observable<R> }
  | { name: 'zip'; description: string; returnType: Observable<R[]> };
In this definition:
```

T represents the types of the source Observables.
```ts
R represents the type of the resulting emitted values.
2. Implement the combineWith Operator
The combineWith function will accept a combination strategy and the Observables to combine, and it will return the appropriate combined Observable type.
```

Here’s the implementation:

typescript
Code kopieren
```ts
import { Observable, combineLatest, concat, merge, forkJoin, race, zip } from 'rxjs';
```

```ts
function combineWith<T, R>(strategy: CombinationStrategy<T, R>['name'], ...sources: Observable<T>[]): CombinationStrategy<T, R>['returnType'] {
  switch (strategy) {
    case 'combineLatest':
      return combineLatest(sources) as CombinationStrategy<T, R>['returnType'];
    case 'concat':
      return concat(...sources) as CombinationStrategy<T, R>['returnType'];
    case 'merge':
      return merge(...sources) as CombinationStrategy<T, R>['returnType'];
    case 'forkJoin':
      return forkJoin(sources) as CombinationStrategy<T, R>['returnType'];
    case 'race':
      return race(...sources) as CombinationStrategy<T, R>['returnType'];
    case 'zip':
      return zip(...sources) as CombinationStrategy<T, R>['returnType'];
    default:
      throw new Error(`Unknown strategy: ${strategy}`);
  }
}
3. Usage Examples
Here’s how you can use combineWith to combine multiple Observables based on different strategies.
```

```ts
combineLatest: Combine the latest values from multiple Observables.
```

typescript
Code kopieren
```ts
const combineLatest$ = combineWith('combineLatest', of(1, 2, 3), of('a', 'b', 'c'));
combineLatest$.subscribe(console.log);
// Output: [3, 'c']
concat: Concatenate Observables in sequence.
```

typescript
Code kopieren
```ts
const concat$ = combineWith('concat', of(1, 2, 3), of(4, 5, 6));
concat$.subscribe(console.log);
// Output: 1, 2, 3, 4, 5, 6
merge: Merge multiple Observables into one.
```

typescript
Code kopieren
```ts
const merge$ = combineWith('merge', of(1, 2, 3), of(4, 5, 6));
merge$.subscribe(console.log);
// Output: 1, 4, 2, 5, 3, 6
forkJoin: Emit the last values from all source Observables.
```

typescript
Code kopieren
```ts
const forkJoin$ = combineWith('forkJoin', of(1, 2, 3), of('a', 'b', 'c'));
forkJoin$.subscribe(console.log);
// Output: [3, 'c']
race: Emit values from the first Observable to emit a value.
```

typescript
Code kopieren
```ts
const race$ = combineWith('race', of(1, 2, 3), of('a', 'b', 'c'));
race$.subscribe(console.log);
// Output: 1 (since the first Observable emits first)
zip: Combine values from multiple Observables by pairing them.
```

typescript
Code kopieren
```ts
const zip$ = combineWith('zip', of(1, 2, 3), of('a', 'b', 'c'));
zip$.subscribe(console.log);
// Output: [1, 'a'], [2, 'b'], [3, 'c']
4. Expanded CombinationStrategy Type with Descriptions
For a better developer experience, we can add descriptions to each strategy, making it easier for developers to understand the behavior of each combination method.
```

typescript
Code kopieren
```ts
type CombinationStrategy<T, R = any> =
  | { name: 'combineLatest'; description: 'Combines the latest values from multiple Observables.'; returnType: Observable<R[]> }
  | { name: 'concat'; description: 'Concatenates Observables sequentially, emitting values from one after the other completes.'; returnType: Observable<R> }
  | { name: 'merge'; description: 'Merges multiple Observables into one Observable, emitting values concurrently.'; returnType: Observable<R> }
  | { name: 'forkJoin'; description: 'Waits for all Observables to complete, then emits the last value from each as an array.'; returnType: Observable<R[]> }
  | { name: 'race'; description: 'Emits values from the first Observable to emit any value, ignoring others.'; returnType: Observable<R> }
  | { name: 'zip'; description: 'Combines Observables by pairing values from each Observable based on their index.'; returnType: Observable<R[]> };
Final Thoughts:
By consolidating the Combination Operators under the combineWith operator, we've created an intuitive, flexible API that simplifies combining multiple Observables, with strong typing and developer-friendly descriptions.
```

Benefits:
Strong Typing: Ensures that the correct combination strategy is applied and that TypeScript knows the exact types of the returned Observables.
Improved Developer Experience: Descriptions and autocomplete make it easier for developers to choose the right combination strategy.
Consistency: All combination logic is encapsulated within combineWith, reducing the need to remember multiple different combination operators.




## rxjs-operator-algebra-hladky-ngindia-2019.txt

Algebra: Reunion Of Broken Parts
--------------------------------------------------------------------

Parts
----------------------

first-order:  1 , 2, 3, 4 , 5
------------
map		

to


To

starts

ends 

```ts
from
```

when

while

until

time

with		
------------------------------------------------------------------------
zipWith

raceWith

combineLatestWith

endWith

startWith

onErrorResumeNextWith

timeoutWith

concatWith

mergeWith

withLatestFrom

latest		with Latest From	combine Latest All	combine Latest	combine Latest With

fork		fork join (give me the last value of all sources, all sources must have completed)

join		fork join

scan
----------


higher-order:  1 , 2, 3, 4 , 5,
               |-------------a----s----h----------
		   |------------V----B----M------
                      |------x-------x----x
                         |-------O---O---O-----
                             |--K--------K--K---K----

------------------
```ts
merge		for first order observables, Merge the values from all observables to a single observable result.
```

mergeWith	merge With

mergeAll	merge All

mergeMapTo	merge Map To

mergeMap	merge Map

mergeScan	merge Scan

mergeAll	for higher order observables

all		processes higher order observables
-----------------------------------------------------------

zipAll		zip All  // 

combineAll	combinevAll

switchAll

mergeAll

concatAll

exhaustAll


combine

flattening operators - nested observable to single observable
-------------------------------------------------------------
concat

merge		merge + all, merge + map		

exhaust 	exhaust + map

switch		switch + map + to


-------------------------------------------------------------

buffer

throttle

window

audit

Combinations	Grouping Of Values Triggered By Events (Notification ObservableS
------------------------------------------------------------------------------------------
combine		combine Latest

combineAll	combine All

combineLatestAll combine Latest All

combineLatest	combine Latest (all must have emitted at least once, exactly the same as with zip)
```ts
				from the latest values of each of its source Observables
```

combineLatestWith combine Latest With

forkJoin	fork Join

zip		creation operators, combining two values in order (like a zipper)
                only when both observable have emitted a last value then zip
--------------------------------------------
zipWith		zip With

zipAll		zip All



withLatest

source observables
--------------------------------------
input1$		1	2	3

input2$		   a       b
-------------------------------------

combine		[1,a][2,a][2,b][3,b]

forkJoin	[3,b]

zip		[1,a]     [2,b]

withLatest          [2,a]     [3,b]


---------------------------------------












map             transform value to value
                transform value to observable

to		to constant value
---------------------------------------------
map		map To

switchMap	switch map to

mergeMap	merge map


concatMap	concat map

concatMapTo	concat map to

exhaustMap	exhaust map

--------------------------------------------
merge		o1, o2 interleave, no concurrency set
--------------------------------------------
mergeMap	merge map

mergeAll	merge all

mergeScan	merge scan

---------------------------------------------
concat		o1 complete -> o2 , concurrency set to 1
--------------------------------------------

concatMap	concat map

concatMapTo	concat Map To

concatAll	concat All

startsWith	starts With add single value

endsWith	ends With   add single value

--------------------------------------------
switch
--------------------------------------------

switchAll

switchMap

switchScan

--------------------------------------------
exhaust
--------------------------------------------

exhaustAll

exhaustMap




--------------------------------------------


combineLatest
--------------------------------------------

input streams, a project function (optional)

accepts 2+

> Whenever any input stream emits a value, it combines the latest values
emitted by each input stream

zip
--------------------------------------------

accepts 2+

input streams, a project function (optional)

> It waits for all input streams to have all emitted their n-th value

>As soon as this condition is met, it combines all those n-th values and emits
the n-th combined value

debounceTime
-------------------------------------------------
accepts 1 input stream, time period number

>Whenever an event is emitted, the time period
```ts
restarts from zero
```

> It waits for a time period
the input stream

of silence measured

of silence and then emits the latest value of

returns a new stream of debounced values

accepts 1

throttleTime
------------------------------------------------------------
input stream, time period number

> It starts by emitting the first values of the input stream

> Then, it limits the rate of values to at most one per time period

returns a new stream of throttled values


-------------------
A stream is a sequence of events over time (eg. a stream of click events). In this episode, I'll use I interval to create a
stream that emits incremental numbers, periodically.

A listener reacts to events emitted by a stream (values, error and completion notification). This is the reactivity principle.
I'll use console. log as a listener to react to the emitted values.

Operators transform, filter and combine streams. An operator never modifies the input stream. Instead, it returns a new
```ts
stream. This is the immutability principle. To create a "gaussian" stream from interval I need:
```

. the mapping operator I map . It projects each event of the input stream with a project function.
. the filtering operator I take to set a maximum amount of events to emit. Indeed, interval emits an infinite
number of events, but I want to print only 25 lines on the console.

--------------




## rxjs-operator-list-combination-operators-bdd.txt

-------------------------------------------------------------------------------------------
Feature: Combination Operators
-------------------------------------------------------------------------------------------

Scenario: combineLatest
gherkin
Code kopieren
Scenario: combineLatest
  Given two source observables that emit values
  When the combineLatest operator is applied with the source observables
```ts
  Then the output should emit an array of the latest values from each source whenever any source emits
```

  Example:
    Given:
      ```
```ts
      const source1 = interval(1000).pipe(take(3)); // emits 0, 1, 2 every second
      const source2 = interval(500).pipe(take(6));  // emits 0, 1, 2, 3, 4, 5 every 500ms
      ```
    When:
      ```
      const combined = combineLatest([source1, source2]);
      ```
    Then:
      The output should emit arrays like `[0, 0]`, `[0, 1]`, `[0, 2]`, `[1, 2]`, `[1, 3]`, `[2, 3]`, `[2, 4]`, `[2, 5]`
Scenario: concat
gherkin
Code kopieren
Scenario: concat
  Given two source observables that emit values
  When the concat operator is applied with the source observables
  Then the output should emit all values from the first observable, and then all values from the second observable
```

  Example:
    Given:
      ```
```ts
      const source1 = of(1, 2, 3);
      const source2 = of(4, 5, 6);
      ```
    When:
      ```
      const concatenated = concat(source1, source2);
      ```
    Then:
      The output should emit `1, 2, 3, 4, 5, 6`
Scenario: forkJoin
gherkin
Code kopieren
Scenario: forkJoin
  Given multiple source observables that emit values and then complete
  When the forkJoin operator is applied with the source observables
  Then the output should emit an array of the last values from each source observable when all sources have completed
```

  Example:
    Given:
      ```
```ts
      const source1 = of(1, 2, 3);
      const source2 = of(4, 5, 6);
      ```
    When:
      ```
      const joined = forkJoin([source1, source2]);
      ```
    Then:
      The output should emit `[3, 6]`
Scenario: merge
gherkin
Code kopieren
Scenario: merge
  Given multiple source observables that emit values
  When the merge operator is applied with the source observables
  Then the output should emit values from all source observables concurrently
```

  Example:
    Given:
      ```
```ts
      const source1 = interval(1000).pipe(take(3)); // emits 0, 1, 2 every second
      const source2 = interval(500).pipe(take(3));  // emits 0, 1, 2 every 500ms
      ```
    When:
      ```
      const merged = merge(source1, source2);
      ```
    Then:
      The output should emit `0, 0, 1, 1, 2, 2`
Scenario: partition
gherkin
Code kopieren
Scenario: partition
  Given a source observable that emits values and a predicate function
  When the partition operator is applied with the predicate function
  Then the output should be two observables: one with values that satisfy the predicate and one with values that do not
```

  Example:
    Given:
      ```
```ts
      const source = of(1, 2, 3, 4, 5);
      const predicate = x => x % 2 === 0;
      ```
    When:
      ```
      const [evens, odds] = partition(source, predicate);
      ```
    Then:
      The `evens` observable should emit `2, 4`
      The `odds` observable should emit `1, 3, 5`
Scenario: race
gherkin
Code kopieren
Scenario: race
  Given multiple source observables that emit values
  When the race operator is applied with the source observables
  Then the output should emit values from the first source observable to emit
```

  Example:
    Given:
      ```
```ts
      const source1 = interval(1000).pipe(take(3)); // emits 0, 1, 2 every second
      const source2 = interval(500).pipe(take(3));  // emits 0, 1, 2 every 500ms
      ```
    When:
      ```
      const raced = race(source1, source2);
      ```
    Then:
      The output should emit `0, 1, 2` from source2
Scenario: startWith
gherkin
Code kopieren
Scenario: startWith
  Given a source observable that emits values
  When the startWith operator is applied with an initial value
  Then the output should emit the initial value first, followed by the source values
```

  Example:
    Given:
      ```
```ts
      const source = of(1, 2, 3);
      const initialValue = 0;
      ```
    When:
      ```
      const started = source.pipe(startWith(initialValue));
      ```
    Then:
      The output should emit `0, 1, 2, 3`
Scenario: withLatestFrom
gherkin
Code kopieren
Scenario: withLatestFrom
  Given two source observables that emit values
  When the withLatestFrom operator is applied with the second observable
  Then the output should emit an array of the source value and the latest value from the second observable
```

  Example:
    Given:
      ```
```ts
      const source1 = interval(1000).pipe(take(3)); // emits 0, 1, 2 every second
      const source2 = interval(500).pipe(take(6));  // emits 0, 1, 2, 3, 4, 5 every 500ms
      ```
    When:
      ```
      const combined = source1.pipe(withLatestFrom(source2));
      ```
    Then:
      The output should emit arrays like `[0, 1]`, `[1, 3]`, `[2, 5]`
Scenario: zip
gherkin
Code kopieren
Scenario: zip
  Given two source observables that emit values
  When the zip operator is applied with the source observables
  Then the output should emit arrays of values from each source observable paired together in order
```

  Example:
    Given:
      ```
```ts
      const source1 = interval(1000).pipe(take(3)); // emits 0, 1, 2 every second
      const source2 = interval(500).pipe(take(3));  // emits 0, 1, 2 every 500ms
      ```
    When:
      ```
      const zipped = zip(source1, source2);
      ```
    Then:
      The output should emit arrays like `[0, 0]`, `[1, 1]`, `[2, 2]`
🧙🏾‍♂️: We've detailed the Given, When, and Then for each combination operator scenario in the BDD style. This structure will help in understanding the behavior of each operator. If you need further scenarios or modifications, please let me know!
```

we are almost done
ChatGPT
🧙🏾‍♂️: Fantastic! Let's continue with the remaining categories. Which category would you like to address next? Here are the remaining categories:

Multicasting Operators
Error Handling Operators
Utility Operators
Conditional and Boolean Operators
Mathematical and Aggregate Operators
Higher-Order Mapping Operators
Let me know your preference, and we'll proceed with the next set of scenarios!







Sende eine Nachricht an ChatGPT





## rxjs-operator-grouping-02-combing.txt

I have here the Rxjs combining operators, please try to group them with applying also a grouping strategy
as you did it with creation operators, here is the list of combining operators

combineLatest

concat

forkJoin

merge

partition

race

zip



Below is a rigorous taxonomy of RxJS combining operators, organized by their semantic strategy
 for orchestrating multiple source Observables. 
Each group is defined by its combination logic
whether it aligns values by emission, merges streams in time, awaits completion, races for the first value, or partitions a single stream.

1. Value‐Alignment Combinators
------------------------------------------------------------------------------------
Emit tuples (or projections) by aligning emissions according to specific coordination rules.

1.1 zip
----------------
Emits an array (or projected result) only when all sources have emitted one new value.

zip<T extends readonly any[], R>(
```ts
  ...sources: [...ObservableInputTuple<T>, project?: (...values: T) => R]
): Observable<T> | Observable<R>
```

Semantics: “Lock‐step” coordination: 
```ts
nth emission from each source produces one array/project(...).
```

Completion: 
Completes when the first source completes without enough buffered values.

1.2 combineLatest
-------------------
Emits an array (or projection) every time any source emits, using each source’s most recent value.

combineLatest<T extends readonly any[], R>(
```ts
  ...sources: [...ObservableInputTuple<T>, project?: (...values: T) => R]
): Observable<T> | Observable<R>
```

Semantics: 
“Latest‐value” coordination: outputs once every source has emitted at least once, then on any subsequent emission.

Completion: Completes when all sources complete.

2. Temporal Merging Strategies
------------------------------------------------------------------------------------
```ts
Interleave or sequence values from multiple streams, without value‐alignment.
```

2.1 merge
----------
Subscribes to all sources immediately and emits values as they arrive, in real time.

merge<T>(
  ...observables: Array<ObservableInput<T> | number>
```ts
): Observable<T>
Semantics: “Interleaving” without buffering or waiting.
```

Completion: Completes when all merged sources complete.

2.2 concat
------------
```ts
Subscribes to each source in sequence: only after one completes does it subscribe to the next.
```

concat<T>(
  ...observables: Array<ObservableInput<T>>
```ts
): Observable<T>
Semantics: “Sequential” merging—source streams are concatenated end‐to‐end.
```

Completion: Completes when the last source completes.

3. Completion & Race Strategies
------------------------------------------------------------------------------------
Emit only upon specific terminal or first‐arrival conditions.

3.1 forkJoin
-----------
Waits for all source Observables to complete, then emits a single array (or projection) of their last emitted values.

forkJoin<T extends readonly any[], R>(
```ts
  ...sources: [...ObservableInputTuple<T>, project?: (...values: T) => R]
): Observable<T> | Observable<R>
Semantics: “Final‐values” coordination—useful for one‐time requests (e.g., HTTP).
```

Emission: Exactly one emission (if every source emits at least once), then completes.

3.2 race
----------
Subscribes to all sources, then mirrors only the first source that emits (value, error, or completion)—all others are unsubscribed.

race<T>(
  ...observables: Array<ObservableInput<T>>
```ts
): Observable<T>
Semantics: “First‐to‐emit” selection.
```

Completion: Mirrors the chosen source’s lifecycle.

4. Stream Partitioning
------------------------------------------------------------------------------------
Split a single source into multiple based on a predicate.

partition
Given a predicate, returns a tuple of two Observables:

partition<T>(
  source: ObservableInput<T>,
```ts
  predicate: (value: T, index: number) => boolean
): [Observable<T>, Observable<T>]
Semantics: Values satisfying predicate go to the first Observable, others to the second.
```

Completion: Both output streams complete when the original source completes.

Summary Table
------------------------------------------------------------------------------------
Group	Strategy	Operators
1. Value‐Alignment	Coordinate emissions into tuples	zip, combineLatest
2. Temporal Merging	Interleave or sequence values	merge, concat
3. Completion & Race	Await all completions or first‐arrival	forkJoin, race
4. Stream Partitioning	Split by predicate	partition
This structured breakdown helps you select the precise combining operator based on whether you need lock‐step value pairing, simple interleaving or sequencing, final‐value aggregation, first‐emitter selection, or conditional splitting.




## rxjs-joining-operators.txt

Also see the Join Creation Operators section above.
-------------------------
combineLatestAll
concatAll
exhaustAll
mergeAll
switchAll
startWith
withLatestFrom

join creation operators
----------------------
combineLatest
concat
forkJoin
merge
partition
race
zip





## rxjs-joining-operators-1.txt



Also see the Join Creation Operators section above.
-------------------------
combineLatestAll
concatAll
exhaustAll
mergeAll
switchAll
startWith
withLatestFrom

join creation operators
----------------------
combineLatest
concat
forkJoin
merge
partition
race
zip



## rxjs-101-sequence-operators.txt

```ts
using System;
using System.Collections.Generic;
using System.Linq;
```

namespace Try101LinqSamples
{
```ts
    public class SequenceOperations
    {
        public List<Product> GetProductList() => Products.ProductList;
        public List<Customer> GetCustomerList() => Customers.CustomerList;
```

        public int EqualSequence()
        {
            #region equal-sequence
```ts
            var wordsA = new string[] { "cherry", "apple", "blueberry" };
            var wordsB = new string[] { "cherry", "apple", "blueberry" };
```

```ts
            bool match = wordsA.SequenceEqual(wordsB);
```

```ts
            Console.WriteLine($"The sequences match: {match}");
            #endregion
            return 0;
        }
```

        // Combine in Markdown.s
        public int Linq97()
        {
            #region not-equal-sequence
```ts
            var wordsA = new string[] { "cherry", "apple", "blueberry" };
            var wordsB = new string[] { "apple", "blueberry", "cherry" };
```

```ts
            bool match = wordsA.SequenceEqual(wordsB);
```

```ts
            Console.WriteLine($"The sequences match: {match}");
            #endregion
            return 0;
        }
```

        public int ConcatSeries()
        {
            #region concat-series
```ts
            int[] numbersA = { 0, 2, 4, 5, 6, 8, 9 };
            int[] numbersB = { 1, 3, 5, 7, 8 };
```

```ts
            var allNumbers = numbersA.Concat(numbersB);
```

```ts
            Console.WriteLine("All numbers from both arrays:");
            foreach (var n in allNumbers)
            {
                Console.WriteLine(n);
            }
            #endregion
            return 0;
        }
```

        public int ConcatProjection()
        {
            #region concat-projections
```ts
            List<Customer> customers = GetCustomerList();
            List<Product> products = GetProductList();
```

```ts
            var customerNames = from c in customers
                                select c.CompanyName;
            var productNames = from p in products
                               select p.ProductName;
```

```ts
            var allNames = customerNames.Concat(productNames);
```

```ts
            Console.WriteLine("Customer and product names:");
            foreach (var n in allNames)
            {
                Console.WriteLine(n);
            }
            #endregion
            return 0;
        }
```

        public int DotProduct()
        {
            #region dot-product
```ts
            int[] vectorA = { 0, 2, 4, 5, 6 };
            int[] vectorB = { 1, 3, 5, 7, 8 };
```

```ts
            int dotProduct = vectorA.Zip(vectorB, (a, b) => a * b).Sum();
```

```ts
            Console.WriteLine($"Dot product: {dotProduct}");
            #endregion
            return 0;
        }
    }
}
```




## rxjs-concating-operators.txt

concatAll
concatMap
concatMapTo
startWith
endWith


