# fetchd

[`fetchd`](./main.go) fetches one to eight HTTP(S) URLs concurrently. The
batch has a 1.5-second deadline. After sending each request, the client waits
up to one second for response headers.

## Run the service

Use Go 1.26 or later and start in the repository root. Keep port 8080 private.
The server listens on all interfaces and accepts caller-supplied URLs.

```sh
cd go-runtime/examples/fetchd
go run .
```

In another terminal, send one `url` parameter per target.

```sh
curl -i --get 'http://127.0.0.1:8080/fetch' \
  --data-urlencode 'url=https://go.dev/' \
  --data-urlencode 'url=https://pkg.go.dev/net/http'
```

For a valid batch, expect HTTP 200 and a JSON array with one result per URL,
in either order. An upstream 404 appears in `status` and a timeout appears in
`error`. The `bytes` count stops at 1 MiB per response.

Change the second parameter to `--data-urlencode 'url=https:/missing-host'`
and try again. The handler returns HTTP 400. The first URL is valid, but
the server checks the entire batch before sending any requests.
[`TestFetchHandlerRejectsPartialBatch`](./main_test.go) verifies that the
upstream server receives zero requests.

## Run the labs

From `go-runtime/examples/fetchd`, run the batch check or the full suite.
The tests start their own local servers.

```sh
go test -run '^TestFetchHandlerRejectsPartialBatch$' -v
go test ./...
```

| Lab | What to look for |
| --- | --- |
| [Values](./value_semantics_test.go) | When copied slices share an array |
| [Scheduler](./scheduler_lab_test.go) | A burst of 64 goroutines and scheduler metrics |
| [Concurrency](./concurrency_lab_test.go) | Channel backpressure, cancellation and mutexes |
| [Interfaces](./interface_lab_test.go) | Typed nil, generic slice types and settable fields |
| [Context](./context_lab_test.go) | Cancellation causes, worker cleanup and server shutdown |
| [Memory](./memory_lab_test.go) | Escaping pointers, slice growth and GC metrics |
| [Transport](./transport_lab_test.go) | HTTP/1 reuse, connection limits and HTTP/2 multiplexing |

For HTTP/1 reuse, read the body to EOF and close it. On Go 1.27 and later,
the [small-body test](./transport_drain_go127_test.go) closes early and waits
for `PutIdleConn` before checking reuse. `Close` can return while the transport
is still draining the body.
