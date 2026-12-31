# How Go 1.22 changed `range` variables

From the repository root, run [the same loops](./loop.go.txt) under two
language versions using a single Go toolchain (Go 1.22 or later).

```sh
cd go-runtime/examples/versionlab
GOTOOLCHAIN=local GOWORK=off GOEXPERIMENT= GOFLAGS= go run .
```

The [runner](./main.go) changes only the [`go` directive](https://go.dev/ref/mod#go-mod-file-go)
in a temporary module. It checks each run against the output below and exits
with an error on a mismatch.

```text
go.mod: go 1.21
closures: [3 3 3]
pointers: [3 3 3]
pointers equal: true
assignment closures: [3 3 3]
shared backing array: [99 99 99]

go.mod: go 1.22
closures: [1 2 3]
pointers: [1 2 3]
pointers equal: false
assignment closures: [3 3 3]
shared backing array: [99 99 99]
```

The first loop saves a closure and `&value` on each iteration. The program
calls the closures and reads the pointers once the loop ends.

With `go 1.21`, `for _, value := range ...` reuses the same [loop variable](https://go.dev/blog/loopvar-preview).
The pointers compare equal and all three closures return the final value,
`3`. With [`go 1.22`](https://go.dev/doc/go1.22#language),
each iteration declares its own `value`. The three addresses differ and the
closures return `1`, `2`, and `3`.

Two results stay the same in both runs.

- `for _, value = range ...` assigns to a variable declared before the loop.
  All three closures read that variable.
- All three rows contain copies of the same slice. Writing `rows[0][0] = 99`
  changes the element they share in the backing array.
