let days = {
  resources: [
    {
      name: "Course Syllabus",
      url: "syllabus"
    },
  ],
  assignments: {
    homework: [
      {
        name: "Hwk 1 (written)",
        title: "The Relational Model",
        url: "hwk1.rel/",
        due: "9/11/2026", // wk2, friday
      },
      {
        name: "Hwk 2 (written)",
        title: "Relational Algebra",
        url: "hwk2.ra/",
        due: "9/25/2026", // wk4, Fri
      },
      {
        name: "Hwk 3 (sql schema)",
        title: "Data Ingestion",
        url: "hwk3.sqlddl/",
        due: "10/7/2026",  // wk6, Wed
      },
      {
        name: "Hwk 4 (sql)",
        title: "Writing SQL Queries",
        url: "hwk4.sqldml/",
        due: "10/19/2026",  // wk 8, Mon
      },
      {
        name: "Hwk 5 (coding)",
        title: "Computing the Closure F+",
        url: "hwk5.closure/",
        due: "10/30/2026",  // wk 9, Fri
      },
      {
        name: "Hwk 6 (coding)",
        title: "BCNF Normalization",
        url: "hwk6.bcnf/",
        due: "11/16/2026", // wk 10, Wed
      },
      // {
      //   name: "Hwk 5 (coding - too easy, but could give them a break as they do their projects)",
      //   title: "Disk Scheduling",
      //   url: "hwk5.disk/",
      //   due: "10/27/2025",  // wk 9, Monday 
      // },
      // {
      //   name: "Hwk 6 (coding - hard)",
      //   title: "Extendible (Dynamic) Hashing",
      //   url: "hwk6.exhash/",
      //   due: "11/21/2025",  // wk 12, Fri 
      // },
      // {
      //   name: "Hwk 7 (written)",
      //   title: "Normalization and DB Theory",
      //   url: "hwk7.theory/",
      //   due: "12/17/2025", // wk 15, finals
      // },
      // {
      //   name: "Hwk 6 (coding - hard)",
      //   title: "B+Tree",
      //   url: "hwk6.btree/",
      //   due: "11/10/2025",
      // },
    ],

    ////////////////////////////// PROJECTS ///////////////////////////////
     projects: [
      {
        name: "Project Teams",
        title: "Team Preferences",
        url: "proj/",
        due: "10/30/2026",  // wk 9, Fri
      },
      // {
      //   name: "Project Prop",
      //   title: "Project Proposal",
      //   url: "proj/#prop",
      //   due: "11/10/2025", // wk 10, friday
      // },
      {
        name: "Project Demo",
        title: "Project Demo - Slides Due",
        url: "proj/#demo",
        due: "12/7/2026",  // wk 14, mon
      },
      {
        name: "Project Code",
        title: "Project Code Due on Github",
        url: "proj/#code",
        due: "12/18/2026",  // finals wk, friday
      },
    ],

    ////////////////////////////////// LABS ////////////////////////////////
    labs: [
      {
        name: "Lab 1",
        title: "SQL: Classic Models",
        url: "lab1.models/",
        due: "10/9/2026", // Mon
      },
      // {
      //   name: "Lab 2",
      //   title: "SQL: More Advanced Queries",
      //   url: "lab2.models/",
      //   due: "10/17/2025", // Fri
      // },
    ],
  },

  lectures: [
    // wk 1
    "Problems in data management",
    "Relational model: Connection to sets",
    "Relational model: keys, schema diagram",
      "Notes: <a href='https://drive.google.com/file/d/10d8JU6ZL2dDySIGkZdV8jXVI9_uiGHPH/view?usp=drive_link'>1a. Intro to DB</a>" + "<br/>" +
      "Notes: <a href='https://drive.google.com/open?id=1C0g0MafIFxPI_h_NRqVvrDeDQ7cxDEyT&usp=drive_fs'>1b. Relational model</a>" + "<br/>" +
      "Assigned: <a href='hwk1.rel/'>Hwk 1 (Relational Model)</a>" + "<br/>"
    ,
    // wk 2
    "<strong>Labor Day<br/>(no class)</strong>",
    "Start relational algebra",
    "RA: set operators, cartesian product",
      "Notes: <a href='https://drive.google.com/open?id=1S_LS_g84QvDuuHNVVIGLpLj8LhUo6NlL'>2a. Relational algebra I</a>",
    // wk 3
    "RA: natural join, outer join",
    "RA: rename, self-joins, aggregation functions",
    "RA: grouping, aggregation",
      "Notes: <a href='https://drive.google.com/file/d/1hQh6ckIrLSNRDf7fsnxVxO1HP1imXFOF'>2b. Relational algebra II</a>" + "<br/>" +
      "Assigned: <a href='hwk2.ra/'>Hwk 2 (Relational Algebra)</a>" + "<br/>" 
      ,
    // wk 4
    "SQL: schema definition",
    "SQL: writing basic queries, joins",
    "SQL: outer joins, renaming, temporary tables",
      "Notes: <a href='https://drive.google.com/open?id=1zntL-g7yGuUg_vNiHy-7lTcZxLSb3TfH&usp=drive_fs'>3a. SQL I</a>" + "<br/>" +
      "Download: <a href='https://www.sqlite.org/'>SQLite3 Database</a> (required)" + "<br>" +
      "Download: <a href='https://sqlitebrowser.org/'>SQLite Browser</a> (suggested)" + "<br>" +
      "SQL: <a href='https://drive.google.com/file/d/1BT2rLI1m_NjLd6BOk0TuKkdPiTc585Dj'>Airport Schema SQL</a>" + "<br>" +
      "SQL: <a href='https://drive.google.com/file/d/18O8tZ9e4kOuhOaX9w0fV8cbg4RkH6uMx'>Airport Populate SQL</a>" + "<br>" +
      "Handout: <a href='https://drive.google.com/open?id=1J_wvCXxMoXLIolvBnkVEm72nMUZDIeSI'>SQL Cheatsheet</a>" + "<br/>"
      ,
    // wk 5
    "SQL: subqueries",
    "SQL: grouping and aggregation",
    "<strong><emph>Class Cancelled</emph></strong>",
      "Notes: <a href='https://drive.google.com/open?id=1xvCIiUSsjQ3meVjtL38yEnuTQQl-TbF5&usp=drive_fs'>3b. SQL II</a>" + "<br>" +
      "SQL: <a href='https://drive.google.com/open?id=1wLhbDNZAsPif1tyWKiw08uzi8_X1z7X7&usp=drive_fs'>Employee SQL</a>" + "<br>" +
      "Study: <a href='https://drive.google.com/open?id=1ys2djah7tQzMvoUq6mwhNLRt0-lTwSWa&usp=drive_fs'>Exam 1 Study Guide</a>" + "<br>" +
      "Assigned: <a href='https://davidtchiu.github.io/teaching/cs360/hwk3.sqlddl/'>Hwk 3 (Data Ingestion)</a>",
    // wk 6
    "SQL: lab",
    "<strong><emph>Review</emph></strong>",
    "<strong><emph>Exam 1</emph></strong>",
      "Lab: <a href='lab1.models'>SQL Lab</a>" + "<br>" +
      "",
    // wk 7
    "Theory: functional dependencies",
    "Theory: attribute-set closure and superkeys",
    "Theory: FD-set closure, Armstrong's axioms",
      "Notes: <a href='https://drive.google.com/open?id=1NHallhEkHCa30613U9Vo7fo1rsHRR-5z'>4. DB Theory I (FDs)</a>" + "<br>" +
      "Notes: <a href='https://drive.google.com/open?id=1zgEzeO3DmOgw1giv0z10sYsxcezSlsXp'>5. DB Theory II (F+, Armstrong)</a>" + "<br>" +
      "Handout: <a href='https://drive.google.com/open?id=1awZlyecQp_U3lOiT2FdwYE-WzvejBzNw'>FD Worksheet (Vols)</a>" + "<br/>" +
      "",
    // wk 8
    "<strong>Fall Break</strong>",
    "Theory: Review of inference rules, F+",
    "Theory: 1NF, 2NF and partial dependencies",
      "Notes: <a href='https://drive.google.com/file/d/10RS1Duw9yQokGhzcIDedqOuKphwBopvD'>6. DB Theory III (1NF, 2NF, BCNF)</a>" + "<br>" +
      "Assigned: <a href='https://davidtchiu.github.io/teaching/cs360/hwk5.closure/'>Hwk 5 (FD Closure: F+)</a>" + "<br>" +
      "Handout: <a href='https://drive.google.com/file/d/1N9XE5p3-fmX-HsbT9-NNxlqzmQEr3RE9'>2NF Worksheet</a>" + "<br/>" +
      "",
    // wk 9
    "Theory: Boyce-Codd Normal Form (BCNF)",
    "Theory: Lossless test; Dependency preservation",
    "Theory: canonical cover and 3NF synthesis",
      "Notes: <a href='https://drive.google.com/open?id=1PCv0hEp3BAlaRSzanh4b2SD9u3ZAaXo1'>7. DB Theory IV (Canonical Cover, 3NF)</a>" + "<br/>" +
      "Handout: <a href='https://drive.google.com/open?id=1Dp_BSTW6yuTY9cowDAalBDXCNjwsjnZz'>BCNF Worksheet</a>" + "<br/>" +
      "Handout: <a href='https://drive.google.com/file/d/1tMsznvv4_wANXm7a6CIeN2unuQSel0zJ'>3NF Worksheet</a>" + "<br/>" +
      "",
    // wk 10
    "Files: file abstraction",
    "Files: access patterns",
    "Files: disk scheduling",
    // "Files: formats and organization",
    // "Files: modeling query costs",
      "Notes: <a href='https://drive.google.com/file/d/1H0UygiqCUrsuP2NnWlf01vRA7Fah6ZWx/view?usp=drive_link'>8. Files and Disks</a>" + "<br/>" +
      "",
    // wk 11
    "Indexing: problem and motivation",
    "<strong><emph>Review</emph></strong>",
    "<strong><emph>Exam 2</emph></strong>",
      "Study: <a href='https://drive.google.com/file/d/18MmQ6mh9-yo47ad_sGmn_93cfwy8hfQx/view?usp=drive_link'>Exam 2 Study Guide</a>" + "<br>" +
      "Assigned: <a href='https://davidtchiu.github.io/teaching/cs360/hwk6.bcnf/'>Bonus Hwk 6 (BCNF)</a>" + "<br>" +
      "",
    // wk 12
    "Indexing: sparse vs. dense",
    "Indexing: B+Tree (properties, insertion)",
    "Indexing: B+Tree analysis",
      "Notes: <a href='https://drive.google.com/file/d/1R5knTB9z3d374okTQ-SArHiiOLQUsdIi/view?usp=drive_link'>9. Indexing</a>" + "<br>" + 
      "Handout: <a href='https://drive.google.com/open?id=1FiLUMuS-4kSUVRssNnBkVTBZVrfldRcj&usp=drive_fs'>B+Tree Worksheet</a>" + "<br/>" +
      "Handout: <a href='https://drive.google.com/open?id=1wWZDXaIae8r4TLA3RaO_QmthnSrni_en&usp=drive_fs'>B+Tree Algorithms</a>" + "<br/>" +
      "",
    // wk 13
    "Project Work Day!",
    "<strong>Thanksgiving</strong>",
    "<strong>Thanksgiving</strong>",
      "",
    // wk 14
    "Cancelled - power out",
    "Indexing: static vs. dynamic hashing",
    "Indexing: extendible hashing",
    // "Start transactions: ACID, serializability",
    // "Transactions: serializability test, precedence graphs",
    // "Transactions: concurrency control",
      "Notes: <a href='https://drive.google.com/file/d/1VPu04xBM7kqIhAXYDhVLvg500EUPbJRR/view?usp=drive_link'>10. Hashing</a>" + "<br>" + 
      "Worksheet: <a href='https://drive.google.com/file/d/1wqFBjv84IOXmbt4S_TWjFDAtk1sDNqWN/view?usp=drive_link'>Extendible Hashing</a>",
    // wk 15
    "<strong><emph>Group Demos Day 1</emph></strong>",
    "<strong><emph>Group Demos Day 2</emph></strong>",
    "<strong>Reading Period</strong>",
      "",
    // wk final
    "",
    "<strong><emph>Final Exam (Comprehensive)<br/>4:00-6:00</emph></strong>",
    "",
      "Study: <a href='https://drive.google.com/open?id=1Mqs4Fh_AQAcombxT8xlKXk6XFaMcUG3l&usp=drive_fs'>Final Study Guide</a> | <a href='https://drive.google.com/file/d/1U6L7IAcOhD7p_y3MaTM4ncaa7ylhDJgk/view?usp=drive_link'>Soln</a>" + "<br>" +
      "",
  ],
};

// print out the schedule to HTML
const schedule = new CourseCalendar("8/31/26", days, MWF);
schedule.generateHTMLResources();
schedule.generateHTMLAssigments();
schedule.generateHTMLCalendar();

