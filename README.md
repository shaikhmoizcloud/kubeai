
# Self-Healing AI DevOps

An AI-powered DevOps remediation platform using:

- Gemini API
- Node.js
- Terraform
- AWS EKS
- Kubernetes
- GitHub Actions

## Project objective

Detect deliberately introduced DevOps failures, diagnose their
root causes, generate repairs, deploy approved corrections,
and verify that the system is healthy.

## Planned agents

1. Kubernetes remediation agent
2. Terraform remediation agent
3. Gemini AI orchestrator

## Safety model

- Kubernetes repairs are restricted to isolated classroom namespaces.
- Terraform infrastructure changes require human approval.
- No unrestricted shell execution.
- No AWS root credentials.
- Every remediation is logged.
- Every repair must be verified.

## Development

Install dependencies:

    npm install

Run the Gemini connectivity test:

    npm start

Run checks:

    npm test

