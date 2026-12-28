let days = {
  resources: [
    {
      name: "Course Syllabus",
      url: "syllabus"
    },
    {
      name: "Textbook (Free): Suzanne J. Matthews, Tia Newhall, Kevin C. Webb. Dive into Systems.",
      url: "https://diveintosystems.org/book/"
    },
    {
      name: "Textbook: Silberschatz, Galvin, and Gagne. Operating Systems Concepts. (\"Dinosaur Book\") 8th edition or higher.",
      url: "https://www.amazon.com/dp/1119800366"
    },
  ],
  assignments: {
    homework: [
      {
        name: "Hwk 1 (vscode)",
        title: "Setting up VSCode",
        url: "hwk1.vscode/",
        weekAssigned: 1,
        due: "1/22/2027", // Fri, wk 1
      },
      // {
      //   name: "Hwk 2 (wordstats)",
      //   title: "Word Stats",
      //   url: "hwk2.wordstat/",
      //   weekAssigned: 2,
      //   due: "2/1/2027",  // Mon, wk 3
      // },
      // {
      //   name: "Hwk 3 (ls2)",
      //   title: "A Suped-Up ls",
      //   url: "hwk3.ls2/",
      //   weekAssigned: 3,
      //   due: "2/12/2027",   // Fri, wk 4
      // },
      // {
      //   name: "Hwk 4 (dsh)",
      //   title: "David Shell",
      //   url: "hwk4.dsh/",
      //   weekAssigned: 5,
      //   due: "3/3/2027", // Wed, wk 7
      // },
      // {
      //   name: "Hwk 5 (sobel)",
      //   title: "Multithreaded Convolution",
      //   url: "hwk5.sobel/",
      //   weekAssigned: 8,
      //   due: "3/19/2027",  // Fri, wk 9 (spring break - is this a good idea?)
      // },
      // {
      //   name: "Hwk 6 (sched)",
      //   title: "Stressin' out the Scheduler",
      //   url: "hwk6.sched/",
      //   weekAssigned: 10,
      //   due: "3/30/2027",  // Wed, wk 11
      // },
      // {
      //   name: "Hwk 7 (thebar)",
      //   title: "The Bartender",
      //   url: "hwk7.thebar/",
      //   weekAssigned: 11,
      //   due: "4/12/2027", // Fri, wk 13
      // },
      // {
      //   name: "Hwk 7 (ts_hashmap)",
      //   title: "Thread-Safe Hashmap",
      //   url: "hwk7.hashmap/",
      //   weekAssigned: 11,
      //   due: "4/7/2027", // Fri, wk 12
      // },
      // {
      //   name: "Hwk 8 (phils)",
      //   title: "Deadlock-Free Philosophers",
      //   url: "hwk7.phils/",
      //   weekAssigned: 12,
      //   due: "4/16/2027", // Fri, wk 13
      // },
      // {
      //   name: "Hwk 8",
      //   title: "Technical Report",
      //   url: "hwk8.report/",
      //   weekAssigned: 14,
      //   due: "5/7/2027",  // Finals
      // },
      // // {
      // //   name: "Hwk 7 (OneLaneBridge)",
      // //   title: "One Lane Bridge ",
      // //   url: "hwk7.thebridge/",
      // //   due: "4/16/2025", // Wed, wk 13
      // // },
      // // {
      // //   name: "Hwk 8 (bankers)",
      // //   title: "Banker's Algorithm",
      // //   url: "hwk7.bankers/",
      // //   due: "4/21/2025",
      // // },

    ],
  },

  lectures: [
    // wk 1
    "<strong>MLK Day<br/>(no class)</strong>",
    "Intro: What's an OS?",
    "History of systems",
    "Read: Appendix A (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/open?id=1dkdLnS2wtQvwzzHTcusHgOq7tOhIKJhA&usp=drive_fs'>1. What is OS?</a>" + "<br/>" +
      "Watch: <a href='https://chsi.harvard.edu/harvard-ibm-mark-1-video'>The Story of Mark I</a>"
    ,
    // wk 2
    "Tutorial 1",
    "Tutorial 2",
    "Tutorial 3",
    // "",
    "Read: <a href='https://diveintosystems.org/book/Appendix1/'>Appendix 1</a> (Dive Into Systems)" + "<br/>" +
      "C tutorial: <a href='tut1'>1. The Basics</a><br/>C tutorial: <a href='tut2'>2. Pointers</a><br/>C tutorial: <a href='tut3'>3. Memory Management</a>"
    ,
    // wk 3
    "Computing models",
    "Bootstrapping, interrupts",
    "Dual mode, system calls",
    // "",
    "Read: Chaps 1.1-1.6 &amp; 2.1-2.9 (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/open?id=1Se4tHmMOkSPjSYu_lBztMaUYUMsAVulF&usp=drive_fs'>2. Interrupts and Syscalls</a>"
    ,
    // wk 4
    "Processes: switching, PCB, address space",
    "Processes: process trees, fork()",
    "Processes: execv(), wait()",
    // "",
    "Read: Chap 3.1-3.4 (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/open?id=199IfMl_lh11136uWAPS0takp2UVrCUIj&usp=drive_fs'>3. Concurrency and Processes</a>"
    ,
    // wk 5
    "Processes: wait(); zombies and orphans",
    "Threads: motivation and kernel support",
    "Threads: pthread library",
    "Read: Chap 4.1-4.4 (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/file/d/1PK8MuVS7SapfhYij8g_szZCuXskKvFJM/view?usp=drive_link'>4a. Thread Support</a>"
    ,
    // wk 6
    "Par: Parallel architectures",
    "Par: Parallel computing patterns",
    "Par: Code examples, Amdahl's Law",
    "Notes: <a href='https://drive.google.com/file/d/1bK8yUalrrdIOvmYSGKVDRci7EYu0gK9l/view?usp=drive_link'>4b. Parallel Computing</a><br/>" +
      "Study: <a href='https://drive.google.com/file/d/10JZ_11JlnbPsXjhoV1YifaH1kDktcPID/edit'>Exam 1 Study Guide</a><br/>" +
      "Read: <a href='http://www.gotw.ca/publications/concurrency-ddj.htm'>The Free Lunch Is Over</a><br/>" +
      "Code: <a href='https://github.com/davidtchiu/cs475-parSum'>Parallel Sum</a><br/>" +
      "Code: <a href='https://github.com/davidtchiu/cs475-parInsertionSort'>Parallel Sort</a>"
    ,
    // wk 7
    "<strong><emph>Review</emph></strong>",
    "<strong><emph>Exam 1</emph></strong>",
    "Scheduling: burst model, FCFS, SJF",
    "Read: Chap 5.1-5.5 (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/file/d/1deZ8rIsKJowuTss0SxCLV2KGgfYrdlvG/view?usp=drive_link'>5. CPU Scheduling</a><br/>" +
      "",
    // wk 8
    "Sched: RR, SRTF",
    "Sched: MLFQ",
    "Sched: hyperthreading, multicore considerations",
    "",
    // wk 9
    "<strong><emph>Spring break</emph></strong>",
    "<strong><emph>Spring break</emph></strong>",
    "<strong><emph>Spring break</emph></strong>",
    "",
    // wk 10
    "Sync: critical section problem",
    "Sync: spinlocks and priority inversion",
    "Sync: blocking locks (mutexes)",
    "Read: Chap 6 (Dinosaur)" + "<br/>" +
      "Notes: <a href='https://drive.google.com/file/d/1SgKoryMAMH-j2OlbsDhBamBWyKC8Zn5N/view?usp=drive_link'>6a. Sync (Part A: Locks)</a><br/>" +
      "Code: <a href='https://github.com/davidtchiu/cs475-spin-vs-blocking'>Spinning vs. Blocking (locks)</a><br/>",
    // wk 11
    // "Sync: monitors and condition variables",
    // "Sync: Java support",
    "Sync: semaphores",
    "Sync: helpful prof, sleeping barber",
    "Sync: bounded buffer problem", // <--  kill this next time?
    "Notes: <a href='https://drive.google.com/file/d/1ht9KJfUKShf39_NFTFEym1uVVtQMoyK0/view?usp=drive_link'>6b. Sync (Part B: Semaphores)</a><br/>" +
      "Study: <a href='https://drive.google.com/file/d/1ActoiNsL62XwmtbPwMcAtI0b4v_Z19Lc/view?usp=drive_link'>Exam 2 Study Guide</a><br/>" +
      "Code: <a href='https://github.com/davidtchiu/cs475-lec-helpfulprof'>Helpful Professor (sem)</a><br/>" +
      "Code: <a href='https://github.com/davidtchiu/cs475-lec-producerConsumer'>Producer Consumer (sem)</a><br/>",
      // "Code: <a href='https://github.com/davidtchiu/cs475-lec-readersWriters'>Readers Writers (sem)</a><br/>",
    // wk 12
    "Deadlocks: conditions and prevention",
    "<strong><emph>Review</emph></strong>",
    "<strong><emph>Exam 2</emph></strong>",
    "",
    // wk 13
    "DL: Cycles vs. Knots (detection)",
    "DL: Bankers algorithm (avoidance)",
    "Memory Management: virtual addressing",
    "Notes: <a href='https://drive.google.com/file/d/1HXztJ0pgirpzAboVMykjmaNmyFZKBUWF/view?usp=drive_link'>7. Deadlocks</a>",
    // wk 14
    "MM: partitioning",
    "MM: paging",
    "MM: TLB and page faults",
    "Notes: <a href='https://drive.google.com/file/d/1Kr1jr4V4WepiFy6UgaMF_hj2gtqVC2sR/view?usp=drive_link'>8. Memory Management</a>",
    // wk 15
    "Virtual Memory: demand paging",
    "VM: page replacement",
    // "VM: clock algorithm",
    // "VM: memory allocation",
    // "VM: malloc(), free()",
    "<strong>Reading Period</strong>",
    "Notes: <a href='https://drive.google.com/file/d/1qMLvRo_hrt22o8Qr9d9-miazyjZn7Via/view?usp=drive_link'>9. Virtual Memory</a>" + "<br/>" +
      "",
    // wk final
    "",
    "<strong><emph>Final Exam (Cumulative)<br/>12:00-2:00</emph></strong>",
    "",
    "Study: <a href='https://drive.google.com/file/d/154lEXT2v7EL92D1jsEFAPl85DBwBrvNl/view?usp=drive_link'>Final Exam Study Guide</a>" + "<br/>",
    // "Final Study Guide: <a href='RG1.pdf'>Part 1</a>, <a href='RG2.pdf'>Part 2</a>"
    ],
};

// print out the schedule to HTML
const schedule = new CourseCalendar("1/18/2027", days, MWF);
schedule.generateHTMLResources();
schedule.generateHTMLAssigments();
schedule.generateHTMLCalendar();
