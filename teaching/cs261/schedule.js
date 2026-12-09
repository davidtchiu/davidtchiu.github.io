let days = {
  resources: [
    {
      name: "Course Syllabus",
      url: "syllabus"
    },
    {
      name: "Community Statement",
      url: "community"
    },
    {
      name: "Download Google Drive App",
      url: "https://www.google.com/drive/download/"
    },
    {
      name: "Department Tutoring Schedule",
      url: "https://www.pugetsound.edu/academics/computer-science/computer-science-current-students"
    }
  ],
  assignments: {
    homework: [
      {
        name: "Hwk 1",
        title: "Letter Counter",
        url: "hwk1.lc/",
        due: "9/9/2026", // Wed, wk 2
      },
      {
        name: "Hwk 2",
        title: "TicTacToe Player",
        url: "hwk2.ttt/",
        due: "9/21/2026", // Mon, wk 4
      },
      {
        name: "Hwk 3",
        title: "You Complete Me",
        url: "hwk3.ycm/",
        due: "10/7/2026", // Wed, wk 6
      }, 
      {
        name: "Hwk 4",
        title: "Linked List Optimizations",
        url: "hwk4.LL/",
        due: "10/23/2026",  // Fri, wk 8 Fall Break
      },
      {
        name: "Hwk 5",
        title: "HTML Tag Validator",
        url: "hwk5.html/",
        due: "11/4/2026",  // Wed, wk 10
      },
      {
        name: "Hwk 6",
        title: "Recursion Exercises",
        url: "hwk6.rec/",
        due: "11/18/2026",  // Fri, wk 11
      },
      {
        name: "Hwk 7",
        title: "City Tracker",
        url: "hwk7.city/",
        due: "12/9/2026",  // Fri, wk 14 (extended due date because I'm an idiot and forgot to post it earlier)
      },
      // {
      //   name: "Hwk (Bonus)",
      //   title: "Evil Hangman (Optional Extra Credit)",
      //   url: "hwk8.ehm",
      //   due: "12/19/2025", // Fri, finals week
      // },
      // {
      //   name: "Hwk 7",
      //   title: "Huffman Encoding",
      //   url: "hwk7.huff",
      //   due: "12/18/2024",
      // },
      // {
      //   name: "Bonus Hwk",
      //   title: "Additional ArrayList Methods",
      //   url: "bonus.AL/",
      //   due: "12/18/2024",
      // },
    ],
    /////////////////////////////////// labs /////////////////////////////////////////
    labs: [
      {
        name: "Lab 1",
        title: "Down on the Farm",
        url: "lab1.farm/",
        due: "9/4/2026",
      },
      {
        name: "Lab 2",
        title: "Inheritance Lab",
        url: "lab2.dice/",
        due: "9/11/2026",
      },
      {
        name: "Lab 3",
        title: "Abstract Classes Lab",
        url: "lab3.lib/",
        due: "9/18/2026",
      },
      {
        name: "Lab 4",
        title: "Exceptions Lab ",
        url: "lab4.exc/",
        due: "9/25/2026",
      },
      {
        name: "Lab 5",
        title: "Complexity Lab",
        url: "lab5.bigO/",
        due: "10/2/2026",
      },
      {
        name: "Lab 6",
        title: "ArrayLists Code-along Lab",
        url: "lab6.AL/",
        due: "10/9/2026",
      },
      // {
      //   name: "Lab 7",
      //   title: "LinkedList Homework Lab",
      //   url: "hwk4.LL/",
      //   //due: "10/18/2024",
      // },
      {
        name: "Lab 8",
        title: "Stacks and Queues Lab",
        url: "lab8.melody/",
        due: "10/23/2026",
      },
      {
        name: "Lab 9",
        title: "Recursion Lab",
        url: "lab9.rec/",
        due: "10/30/2026",
      },
      {
        name: "Lab 11",
        title: "Expression Trees (Binary Trees)",
        url: "lab11.expr/",
        due: "11/13/2026",
        },
        {
          name: "Lab 12",
          title: "Binary Search Trees Lab",
          url: "lab12.bst/",
          due: "11/20/2026",
        },
        {
          name: "Lab 13",
          title: "Maps Lab",
          url: "lab13.map/",
          due: "12/4/2026",
        },
        // {
        //   name: "Lab 12",
        //   title: "Sorting Lab",
        //   url: "https://cs.pugetsound.edu/~dchiu/cs261/lab12.sorters/",
        //   due: "12/7/2022",
        // },
    ],
  },
  lectures: [
    // wk 1
    "Course overview and code-along review",
    "Lab 1: Down on the Farm",
    "Inheritance: motivation, abstraction",
    "Inheritance: this(), super(), constructor chaining",
    "Read: <a href='https://drive.google.com/open?id=1HdIsu7PkFtepAlF7fk5NWZMBRHDFXPBM'>Inheritance</a>" + "<br/>" +
      "Notes: <a href='https://drive.google.com/drive/u/0/folders/1Pjg5NZRBFTAlffz6M1XRPhrdcLY0lrr1'>1a. Inheritance</a>" + "<br/>" +
      "Assigned: <a href='hwk1.lc/'>Hwk 1 (Letter Counter)</a>" + "<br/>" +
      "Assigned: <a href='lab1.farm/'>Lab 1</a>",
    // wk 2
    "<strong><emph>Labor Day<br/>(No Class)</emph></strong>",
    "Polymorphism, object substitution, down-casting",
    "Lab 2: Inheritance Lab",
    "Method @Override, dynamic dispatch",
    "Read: <a href='    https://drive.google.com/open?id=1OWrluvtRL5mpO1DcSQ5dpXYfswwtpS8x'>Polymorphism</a>" + "<br/>" +
      "Notes: <a href='https://drive.google.com/file/d/1eofxLACqANNzNL3ueYkzf7WDezQy4jwH/view'>1b. Polymorphism</a>" + "<br/>" +
      "Assigned: <a href='hwk2.ttt/'>Hwk 2 (TicTacToe)</a>" + "<br/>" +
      "Assigned: <a href='lab2.dice/'>Lab 2</a>",
    // wk 3
    "Review dynamic dispatch; Abstract classes",
    "Java Interfaces",
    "Lab 3: Abstract classes Lab",
    "Multiple implementation",
    "Read: <a href='https://drive.google.com/open?id=1RsmCUeXz9TjIV1PdHgfb-P3drY0smJaz'>Abstract Class and Interface</a>" + "<br/>" + 
      "Notes: <a href='https://drive.google.com/open?id=1TAfKL771wsDGCnM4CjqXQvSCVp24SgNt'>1c. Abstract Class and Interface</a>" + "<br/>" +
      "Code-Along (Mon): <a href='https://drive.google.com/open?id=1t2xCKIeetcOfAOL_IE82h9luCTUe7IlH'>ShapeManager</a>" + "<br>" +
      "Code-Along (Wed): <a href='https://drive.google.com/open?id=1Voe6PWdSiu667Tk_j36droAiC2CXx5Ij'>UniversalRemote</a>" + "<br>" +
      "Assigned: <a href='lab3.lib/'>Lab 3</a>",
    // wk 4
    "Exceptional execution",
    "More on exceptions: try, catch, finally",
    "Lab 4: Exceptions Lab",
    "Big-O notation",
    "Notes: <a href='https://drive.google.com/file/d/1olL6INJ6t9-saScP7MIgERA82XjVQiRb'>2. Exceptions</a>" + "<br>" +
      "Code-Along (Mon): <a href='https://drive.google.com/file/d/1AfUNaEovB1FmGOlRCbABAN8XcO8MBzRp'>RosterPrinter</a>" + "<br>" +
      // "Code-Along (Wed): <a href='https://drive.google.com/file/d/1K1O55c47BP6gBBUt8jf4eoisLFkOTAkj'>ATM</a>" + "<br>" +
      "Assigned: <a href='lab4.exc/'>Lab 4</a>",
    // wk 5
    "Big-O: cases",
    "Big-O: logarithmic time, binary search",
    "Lab 5: Big-O Lab",
    "<strong><emph>Review for Exam 1</emph></strong>",
    "Notes: <a href='https://drive.google.com/file/d/1WmJ232cmBuTSdOqVGbD-SWG7p-LcFkdJ/view?usp=drive_link'>3. Big-O Notation</a>" + "<br>" +
      "Notes: <a href='https://drive.google.com/file/d/1WkjPSVABZwA7Dryk44V-s3yDk4v_BZEI/view?usp=drive_link'>Study Guide 1</a> (<a href='https://drive.google.com/file/d/1aA0CZgQsIIfKJfs2AVLV6QRmSZA1gWBU/view?usp=drive_link'>Soln</a>)" + "<br>" +
      "Assigned: <a href='hwk3.ycm/'>Hwk 3 (AutoComplete)</a>" + "<br>" +
      "Assigned: <a href='lab5.bigO/'>Lab 5</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/file/d/1l-pDNz8EmHhcGjzkgYBFSLzrYyuKL7Y8/view?usp=drive_link'>From Study Guide 1</a>"
    ,
    // wk 6
    "<strong><emph>Exam 1</emph></strong>",
    "List interface, ArrayList: add(), reallocate()",
    "Lab 6: ArrayList Code-Along Lab",
    "Amortized analysis; Start Linked Lists",
    "Notes: <a href='https://drive.google.com/open?id=1uhHrwCf8Py2unFwJQov1ocMEcoXwFxnE'>4a. List and ArrayList</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/open?id=1hRMDDqLdPqF8wW72LFHreew-ydT95lgP'>MyArrayList</a>" + "<br>" +
      "Assigned: <a href='lab6.AL/'>Lab 6</a>" + "<br>" + 
      "",
    // wk 7
    "LL: get(), set(), add()",
    "LL: direct manipulation of nodes",
    "Lab 7: LL Homework Code-Along Lab",
    "LL: more puzzles and exercises",
    "Notes: <a href='https://drive.google.com/open?id=1AHXq8pPrhZdtr8UQU2iUuQ6UONQ_JqIy'>4b. LinkedList</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/open?id=17t1uav5RtJcIfYymLCjfg2yC44fjxzIJ'>SinglyLinkedList</a>" + "<br>" +
      "Worksheet: <a href='https://drive.google.com/open?id=1njFOzAYMIC88NP0oG4MrSHMGaCa-a-K2'>Draw and Code</a>" + "<br>" +      
      "Assigned: <a href='hwk4.LL/'>Hwk 4 (Linked Lists)</a>" + "<br>" + 
      "",
    // wk 8
    "<strong>Fall Break</strong>",
    "Stacks and Queues problem solving",
    "Lab 8: Stacks and Queues (MelodyPlayer)",
    "Stack/Queue programming challenges",
    "Notes: <a href='https://drive.google.com/file/d/1EKGDJX_2CP5nH1LYdXJB0Ov0m3pvMSOT/view?usp=drive_link'>5. Stacks and Queues</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/file/d/1CNQxCdSYKroDf76VbeCrFyoRN-zz80eK'>Stack, Queue Examples</a>" + "<br>" +
      "Assigned: <a href='lab8.melody/'>Lab 8</a>" + "<br>" + 
      "",
    // wk 9:
    "Recursion: code tracing",
    "Recursive code writing and pitfalls",
    "Lab 9: Recursion Lab",
    "Recursive code writing: passing state",
    "Notes: <a href='https://drive.google.com/open?id=1Sbyw4q3oqvmaMwXfjwdkRNwscs41blzU'>6a. Recursion (Part I)</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/open?id=1exVtfzSHPHy-x419iI7ylImAWtZ0loY9'>Recursive Examples</a>" + "<br>" +
      "Assigned: <a href='lab9.rec/'>Lab 9 (Recursion)</a>" + " | " + "<a href='https://drive.google.com/open?id=1r4t_FAQ_h53lMtw-kW09So1LXMfJrFyL&usp=drive_fs'>Soln</a>" + "<br>" +
      "Assigned: <a href='hwk5.html/'>Hwk 5 (HTML Validator)</a>" + "<br>" +
      "",
    // wk 10
    "Recurrences and Big-O",
    "Big-O continued",
    "Lab 10: Recursion Homework Lab",
    "Recursive structures",
    "Notes: <a href='https://drive.google.com/open?id=1Sbyw4q3oqvmaMwXfjwdkRNwscs41blzU'>6b. Recursion (Part II)</a>" + "<br>" +
      "Handout: <a href='https://drive.google.com/open?id=1ie90-rnhsaHUFGTMhwdhmlybUqE93QPS&usp=drive_fs'>Telescoping Method (Recursive Big-O)</a>" + "<br>" +
      "Handout: <a href='https://drive.google.com/file/d/15da5owQ5YC1SpAYrXzy4-LVY_qlgXQdr/view?usp=drive_link'>Shortcutting Method (Recursive Big-O)</a>" + "<br>" + 
      "Code: <a href='https://drive.google.com/file/d/1IQxEVZIIvYm1eQHEHFIlRLmHbzJBNaBU/view?usp=drive_link'>Recursive Linkedlist</a>" + "<br>" +
      "Assigned: <a href='hwk6.rec/'>Hwk 6 (Recursion)</a>" + "<br>" + 
      "",
    // wk 11
    "Start Trees and Binary Trees",
    "BSTs Binary Search Trees",
    "Lab 11: Expression Tree Lab",
    "<strong><emph>Review for Exam 2</emph></strong>",
    "Notes: <a href='https://drive.google.com/file/d/1uwm3Ad6Cdfhmkr0znbACE5RtdUKeRmxT/view?usp=drive_link'>Study Guide 2</a> (<a href='https://drive.google.com/open?id=1fC3e-Tw0f7A7W5AKdumEUYH9Iq99V8ds&usp=drive_fs'>Sol'n code</a>)" + "<br>" +
      "Notes: <a href='https://drive.google.com/open?id=14JzZd-vpS_GlYhQTT3JP2nDQbQFm7RBK&usp=drive_fs'>7a. Trees (Part I)</a>" + "<br>" +
       "Assigned: <a href='lab11.expr/'>Lab 11</a>" + "<br>" +
       "",
    // wk 12
    "<strong><emph>Exam 2</emph></strong>",
    "BST operations",
    "Lab 12: BST Lab",
    "BST lab review and Big-O", 
    "Notes: <a href='https://drive.google.com/open?id=1zZQTRkvwQf7cEdHIfx_AgRW5ZhJzPlr1&usp=drive_fs'>7b. Trees (Part II - BST)</a>" + "<br>" +
      "Code: <a href='https://drive.google.com/open?id=1ON-XNal9On2dghqwarpZH8sdXUC9vgqD&usp=drive_fs'>BST starter</a>" + "<br>" +
      "Worksheet: <a href='https://drive.google.com/open?id=14-p5LvVr1bC5oGAgVckkvdHb2Iuuw-qD&usp=drive_fs'>BST</a>" + "<br>" +
      "Assigned: <a href='lab12.bst/'>Lab 12</a>" + "<br>" +
      "",
    // "(Min-)Heaps and PriorityQueues",
    // "Lab 11: PriorityQueue Code-Along Lab",
    // "Big-O of heaps and PriorityQueues",
    // wk 13
    "Work Day!",
    "<strong><emph>Thanksgiving</emph></strong>",
    "<strong><emph>Thanksgiving</emph></strong>",
    "<strong><emph>Thanksgiving</emph></strong>",
    "",
    // wk 14
    "HashMaps: Usage and Problem solving with",
    // "Start Hashing: Entry<K,V> class, hashcode()",
    "HashMaps: open addressing and rehashing",
    "Lab 13: Hashing Lab",
    "HashMaps: chaining",
    "Notes: <a href='https://drive.google.com/file/d/1LiP0p9Nmn2B196wsd7D-CXe-NkzTwN-J/view?usp=drive_link'>8. Hashing</a>" + "<br>" +
      "Worksheet: <a href='https://drive.google.com/file/d/1_4c9J20gZUWOp9XngwE-0jyGEOnd3aJ6/view?usp=drive_link'>HashMap Use</a>" + "<br>" +
      "Solution: <a href='https://drive.google.com/open?id=1e_94gMnA8b1YyGELIDFaMSLQyW4ZZOaL&usp=drive_fs'>HashMap Lab Soln</a>",
    // wk 15
    "Merge Sort",
    "Quick Sort",
    "<strong>Reading Period</strong>",
    "<strong>Reading Period</strong>",
    "Notes: <a href='https://drive.google.com/open?id=1cRT4Dmb95IirN08WrvuHyBQAIj1sh48R&usp=drive_fs'>9. Sorting</a>" + "<br>" +
      "Worksheet: <a href='https://drive.google.com/file/d/1qu3SCRbM9atiLGdzcMGJP_SHe5GAuEKQ/view?usp=drive_link'>Quicksort</a>",
      ,
    // wk final
    "",
    "<strong><emph>Final Exam (Comprehensive)<br/>12:00-2:00</strong></emph>",
    "",
    "",
    "Notes: <a href='https://drive.google.com/open?id=1fgJFWRUY5wnpPmXOFHdeYkAA_cQolYPU&usp=drive_fs'>Study Guide 3</a> (<a href='https://drive.google.com/open?id=1CFLefcQc6omlLnqEbnKQaMvLPpvZKVP_&usp=drive_fs'>Sol'n</a>, <a href='https://drive.google.com/open?id=1U9gcw54xNQB3lbVgzJe70Ty4TlrBunI3&usp=drive_fs'>Code</a>)" + "<br>" +
      "",

  ],
};

// print out the schedule to HTML
const schedule = new CourseCalendar("8/31/2026", days, MWRF);
schedule.generateHTMLResources();
schedule.generateHTMLAssigments();
schedule.generateHTMLCalendar();
