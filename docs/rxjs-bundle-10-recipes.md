# recipes

=== RxJS Bundle 10: Recipes & Patterns ===
Files: 1

* rxjs-backpressure-mathew-podwysocki.txt  (C:\Users\HP\Learning-Local\RxJs\_Rxjs-Workshop\_text\_rxjs\_effects\rxjs-backpressure-mathew-podwysocki.txt)



## rxjs-backpressure-mathew-podwysocki.txt

https://www.youtube.com/watch?v=-vPFP-2Mkl8

Observables and Backpressure

Yes, Observables can have backpressure
- Can be lossy (pausable, sample, throttle)
- Can be lossless (buffer, pausableBuffered, controlled)
- Will be built into the subscriptions starting in 2.4

```ts
var pausable = chattyObservable.pausableBuffered();
pausable.pause();
pausable.resume();
```

```ts
var subscription = chattyObservable.subscribe(print);
subscription.request(10);
```


