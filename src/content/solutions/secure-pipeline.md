---
{
  "number": "02",
  "title": "Secure pipeline",
  "icon": "02-maker-checker",
  "summary": "One approved pipeline that every team inherits, with security checks built in and no one approving their own change.",
  "problem": {
    "heading": "One person can release alone",
    "bad": "Each team builds its own pipeline. Controls differ, security checks can be skipped, and one person can write, approve and release a change.",
    "idea": "A shared template defines the path, and a policy outside the project keeps the mandatory jobs in place."
  },
  "diagram": {
    "columns": [
      {
        "name": "Makers",
        "nodes": [
          {
            "icon": "developer",
            "title": "Developer",
            "text": "Opens a merge request"
          }
        ]
      },
      {
        "name": "Golden pipeline",
        "nodes": [
          {
            "icon": "build-pipeline",
            "title": "Shared template",
            "text": "Build and test"
          },
          {
            "icon": "shield",
            "title": "Enforced policy",
            "text": "Mandatory checks"
          },
          {
            "icon": "audit",
            "title": "Code and component scans",
            "text": "Quality gate"
          }
        ]
      },
      {
        "name": "Checkers",
        "nodes": [
          {
            "icon": "approver",
            "title": "Code owner",
            "text": "Approves the merge"
          },
          {
            "icon": "lock",
            "title": "Release approver",
            "text": "Approves production"
          }
        ]
      },
      {
        "name": "Run",
        "nodes": [
          {
            "icon": "repository",
            "title": "Trusted repository",
            "text": "One signed artifact"
          },
          {
            "icon": "server",
            "title": "Production",
            "text": "Pipeline deploys only"
          }
        ]
      }
    ],
    "links": [
      "change",
      "evidence",
      "approved"
    ],
    "base": "Audit record: who made, checked and released each version"
  },
  "walkthrough": {
    "title": "What runs on every change",
    "record": "The record shows who made and checked each version, and when",
    "steps": [
      {
        "icon": "code",
        "title": "Commit",
        "text": "Settings are validated and the change is checked for passwords and keys.",
        "stops": "An exposed secret stops the run and gets replaced."
      },
      {
        "icon": "build-pipeline",
        "title": "Build",
        "text": "Build and unit test, with dependencies from the trusted repository only.",
        "stops": "Components from anywhere else are refused."
      },
      {
        "icon": "audit",
        "title": "Analyse",
        "text": "Code quality, code security and component policy run.",
        "stops": "Below the agreed threshold, the merge is blocked."
      },
      {
        "icon": "approver",
        "title": "Review",
        "text": "A code owner who did not write it approves the merge.",
        "stops": "The author cannot approve. A new commit cancels earlier approvals."
      },
      {
        "icon": "package",
        "title": "Publish",
        "text": "One versioned, signed artifact is produced and promoted to test.",
        "stops": "Versions cannot be overwritten."
      },
      {
        "icon": "release",
        "title": "Release",
        "text": "A release approver sees the evidence, then the same artifact is deployed.",
        "stops": "Unsigned or untested packages are rejected."
      }
    ]
  },
  "second": {
    "label": "Blueprint",
    "title": "Close the side doors",
    "text": "If someone can deploy or publish by hand, the pipeline checks can be skipped.",
    "layers": [
      {
        "icon": "release",
        "title": "Deploy",
        "text": "Only the pipeline identity can deploy to production"
      },
      {
        "icon": "repository",
        "title": "Publish",
        "text": "Only the pipeline writes to the release repository"
      },
      {
        "icon": "branch-merge",
        "title": "Branch",
        "text": "Changes enter only by merge request"
      },
      {
        "icon": "lock",
        "title": "Rules",
        "text": "Approval rules are locked above project level"
      },
      {
        "icon": "warning",
        "title": "Emergency",
        "text": "Sealed break-glass access that forces a review"
      }
    ]
  },
  "phases": [
    {
      "icon": "audit",
      "title": "Assess",
      "text": "Current pipelines and approvals"
    },
    {
      "icon": "checklist",
      "title": "Set policy",
      "text": "What fails a build, who checks"
    },
    {
      "icon": "shield",
      "title": "Prove",
      "text": "One application, including bypass attempts"
    },
    {
      "icon": "roadmap",
      "title": "Onboard",
      "text": "Applications in waves"
    }
  ],
  "questions": [
    {
      "q": "A developer deletes the security job.",
      "a": "The enforced policy adds it back. The pipeline definition is not the project team's to remove."
    },
    {
      "q": "An old application has hundreds of findings.",
      "a": "Block new findings first. Give the old ones a deadline by severity."
    },
    {
      "q": "Does this slow teams down?",
      "a": "Run checks in parallel where possible, and measure pipeline time before and after."
    }
  ],
  "tools": [
    {
      "title": "Pipeline and code",
      "names": [
        "GitLab",
        "Jenkins",
        "Bitbucket",
        "SonarQube"
      ],
      "text": "Template, checks and protected branches."
    },
    {
      "title": "Components",
      "names": [
        "JFrog",
        "Sonatype"
      ],
      "text": "Trusted repository and component policy."
    }
  ]
}
---
