## HTTP (Hyper text tranfer protocol)
slide link: https://projects.100xdevs.com/tracks/http-deep-dive/HTTP-Deep-dive-1

It is a communication protocol that allows a client and a server to exchange data over a network.
The process step-by-step
1. You enter a URL in your browser.
2. The browser resolves the domain name using DNS.
3. A connection is established with the server.
4. The browser sends an HTTP request.
5. The server processes the request.
6. The server returns an HTTP response.
7. The browser renders the response.

## HTTP methods:
1.GET: Retrieve data
2.POST: Create a new resource
3.PUT: Replace an existing resource
4.PATCH: Partially update a resource
5.DELETE: Delete a resource

## HTTP status codes:
a. 1xx: Informational (Request processing continues)
b. 2xx: Success (Request successfully processed)
c. 3xx: Redirection (further action needed)
d. 4xx: Client error
e. 5xx: Server error

Important status codes
Code	Name	              Meaning
200	    OK	                  Request successful
201	    Created	              Resource created
202	    Accepted	          Accepted for processing, not necessarily completed
204	    No Content	          Successful request, no response body
301	    Moved Permanently     Permanent redirect
302	    Found	              Temporary redirect
304	    Not Modified	      Cached resource is still valid
400	    Bad Request	          Invalid request
401	    Unauthorized	      Missing or invalid authentication
403	    Forbidden	          Server refuses access
404	    Not Found	          Resource doesn't exist
405	    Method NotAllowed     HTTP method isn't supported for this resource
409	    Conflict	          Request conflicts with current resource state
422	    UnprocessableContent  Request data failed validation
429	    Too Many Requests	  Rate limit exceeded
500	    Internal Server Error Unexpected server error
502	    Bad Gateway	          Gateway received an invalid upstream response
503	    Service Unavailable	  Server temporarily unavailable
504	    Gateway Timeout	      Gateway didn't receive a timely upstream response
