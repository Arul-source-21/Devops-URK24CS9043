# Architecture comparison
| Aspect | Monolithic | Microservices |
|---|---|---|
| Structure | One HTML application | Eight services and gateway |
| Deployment | One file | Independent Node.js processes |
| Storage | Shared browser local storage | Service-owned JSON files or static data |
| Communication | JavaScript functions | HTTP REST APIs |
| Scaling | Whole application | Individual services in principle |
| Fault isolation | Limited | Better isolation, but dependencies can fail |
| Complexity | Low | Higher networking and coordination overhead |
| Testing | Single application | Unit, integration and end-to-end tests |

## Conclusion
The monolith is simpler for a small prototype. Microservices separate responsibilities and permit independent deployment, but require stronger operational controls. The current local demo does not implement distributed scaling or production deployment.
