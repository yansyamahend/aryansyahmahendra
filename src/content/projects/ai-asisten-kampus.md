---
title: AI Asisten Kampus
summary: A prototype to help students find campus information by asking questions.
status: In Progress
featured: true
role: Prototype development
design:
  - title: Public campus information
    description: No sign-in required.
  - title: Private student records
    description: Sign-in and record ownership required.
---

## Why I’m building it

I’m developing the prototype around two kinds of questions. A student might ask where to find a campus service, or they might ask about their own academic records. The information needed to answer those questions has different access rules.

## The access decision

The design keeps public campus information available without sign-in. For a question about an academic record, the application would check who is signed in and whether the record belongs to that student before using it in an answer.

## What I want to verify

The access checks should allow a public question without an account, ask a signed-out student to sign in before sharing a private record, and withhold a record that belongs to someone else.
