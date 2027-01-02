## CS 456 - Operating Systems - Syllabus


#### Course Info
- Instructor: David Chiu
- Web page: [https://davidtchiu.github.io/teaching/cs456/](https://davidtchiu.github.io/teaching/cs456/)
- Email: [dchiu@pugetsound.edu](mailto://dchiu@pugetsound.edu)
- Office: TH 303
- Office Hours: Drop in when door's open, or schedule an appointment using the QR code below\
    <img width="85px" src="../../calendar-qrcode.png" />

#### Course Description
One the most complex software systems ever assembled, the modern operating system serves as the interface between the human and the machine. This course traces how the simple idea of "resource sharing"  unravels into some of the most confounding problems and original breakthroughs in computer science. Course topics include process and thread management, input/output, CPU scheduling, concurrency and synchronization, memory management, virtual memory, and caching. Students taking this course will learn how to deal with the intricacies of low-level programming, parallel computing, and tackling synchronization problems. The C programming language will be taught. 

<!-- One the most complex software systems ever assembled, the modern operating system serves as the interface between the human and the machine. This course traces how the simple idea of "resource sharing"  unravels into some of the most confounding problems and original breakthroughs in computer science. Course topics include process and thread management, input/output, CPU scheduling, synchronization primitives, memory management, and file systems. Students taking this course will learn how to deal with the intricacies of low-level programming, parallel computing and synchronization problems, and will also receive kernel-development experience through the design and implementation of various subsystems in a real operating system. The C programming language will be used.  -->

#### Prerequisites
A grade of C- or higher in the following course(s) is required:
 - CSCI 281: Assembly Language and Computer Architecture


#### Required Textbook

- Silberschatz, Galvin, and Gagne. [Operating Systems Concepts](https://www.amazon.com/Operating-System-Concepts-Abraham-Silberschatz/dp/0470128720). 8th Ed. or greater. (Required)
- Suzanne J. Matthews, Tia Newhall, Kevin C. Webb. [Dive into Systems (Free)](https://diveintosystems.org/book/) (Required for learning C)

  
#### Student Course Outcomes
Students taking this course will:
- Be proficient in C.
- Be proficient in the use of the Linux environment for coding, compilation, debugging, and testing.
- Understand the objectives and functions of modern operating systems.
- Understand reasons for using interrupts, dispatching, and context switching to support concurrency.
- Compare and contrast the common algorithms used for both preemptive and non-preemptive
scheduling of tasks in operating systems.
- Understand concurrency issues in multiprocessor systems.
- Understand techniques for achieving synchronization in an operating system.
- Accurately analyze code to identify race conditions and appropriate solutions for addressing race
conditions. 
- Design and implement concurrent programs using proper synchronization techniques.
- Summarize the principles of virtual memory as applied to caching and paging.
<!-- - Code/Develop efficient programs that consider the effects of page replacement and frame allocation
on the performance of a process and the system in which it executes. -->
<!-- - Evaluate the merits and downfalls of various OS policies. -->
<!-- - Gain experience with key components in an OS kernel. -->


#### Course Topics
- The history and current state of computer systems
- Process management
- Threads (pthread) and parallel programming
- Interrupts and system calls
- CPU scheduling
- Synchronization primitives: locks and semaphores
- Deadlocks
- Memory management and virtual memory

#### Grade Breakdown
Your final grade will be assessed as follows:

|   | % Weight |
| :--- | :--- |
| Participation | 7% |
| Homework Assignments | 35% |
| Technical Report | 8% |
| Midterm I | 15% |
| Midterm II | 15% |
| Final Exam (comprehensive) | 20% |


{% include syllabus-my-boilerplate.md %}

#### Random Code Scrutiny
As an AI-proofing measure, after the completion of each assignment, I will randomly select a subset of students to participate in individual code reviews in my office. During this "oral exam," we will comb through your code, and I will ask you detailed questions about its implementation, design decisions, and behavior.

Your performance during the code review may directly impact your grade on the assignment, in both negative or positive directions. Demonstrating a strong understanding of your code may result in an upward adjustment to your grade, even if your submitted code contains errors. Conversely, an inability to explain or demonstrate an understanding of your own code may result in a substantial grade reduction, even if your submitted code compiles and runs perfectly. 

Selections are made independently for each assignment, so you should not assume that you won't be selected in consecutive weeks!


{% include syllabus-univ-boilerplate.md %}