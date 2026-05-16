// ============================================================
// Wedding Video Editing Agency — Mock Data Store
// ============================================================

const APP_DATA = {
  currentUser: {
    id: 1,
    name: "Arpan Dey",
    role: "Studio Director",
    initials: "AD"
  },

  editors: [
    { id: 1, name: "Arpan Dey", initials: "AD", role: "Lead Editor", activeProjects: 2, completedProjects: 15, avgDeliveryTime: "3.5 Days", revisionCount: 4, performanceScore: 98, status: "online" },
    { id: 2, name: "Riya Sen", initials: "RS", role: "Highlight Specialist", activeProjects: 4, completedProjects: 28, avgDeliveryTime: "2 Days", revisionCount: 12, performanceScore: 94, status: "online" },
    { id: 3, name: "Anik Ghosh", initials: "AG", role: "Teaser Editor", activeProjects: 5, completedProjects: 42, avgDeliveryTime: "1 Day", revisionCount: 8, performanceScore: 96, status: "away" },
    { id: 4, name: "Priya Sharma", initials: "PS", role: "Color Grader", activeProjects: 3, completedProjects: 19, avgDeliveryTime: "2.5 Days", revisionCount: 2, performanceScore: 99, status: "online" },
    { id: 5, name: "Dev Kumar", initials: "DK", role: "Full Film Editor", activeProjects: 2, completedProjects: 11, avgDeliveryTime: "14 Days", revisionCount: 15, performanceScore: 88, status: "offline" }
  ],

  projects: [
    {
      id: "PRJ-1042",
      coupleName: "Ayesha & Rahul",
      weddingDate: "2026-04-12",
      clientStudio: "Cinematic Vows Studio",
      editorId: 2,
      deliveryDeadline: "2026-05-12",
      videoType: "Highlight (5 mins)",
      priority: "high",
      paymentStatus: "paid",
      progress: 65,
      status: "editing-in-progress",
      revisions: 0,
      totalValue: 2500,
      paidAmount: 2500,
      editorCost: 800,
      footageLink: "https://drive.google.com/drive/folders/ayesha-rahul-raw",
      songLinks: "1. Perfect - Ed Sheeran\n2. Din Shagna Da",
      clientInstructions: "Focus on candid moments. Avoid too many drone shots. Cinematic color grading.",
      referenceVideo: "https://youtube.com/watch?v=example1",
      revisionNotes: "None yet.",
      comments: [
        { id: 1, authorId: 1, text: "Please use cinematic pacing in ceremony.", time: "2 hours ago" },
        { id: 2, authorId: 2, text: "First draft ready by tomorrow.", time: "1 hour ago" },
        { id: 3, authorId: 1, text: "Client requested softer music.", time: "15 mins ago" }
      ]
    },
    {
      id: "PRJ-1043",
      coupleName: "Sneha & Vikram",
      weddingDate: "2026-04-15",
      clientStudio: "Moments Captures",
      editorId: 3,
      deliveryDeadline: "2026-04-30",
      videoType: "Teaser (1 min)",
      priority: "urgent",
      paymentStatus: "partial",
      progress: 20,
      status: "footage-received",
      revisions: 0,
      totalValue: 1500,
      paidAmount: 750,
      editorCost: 400,
      footageLink: "https://drive.google.com/drive/folders/sneha-vikram-raw",
      songLinks: "Upbeat instrumental",
      clientInstructions: "Fast-paced editing for Instagram Reels.",
      referenceVideo: "https://instagram.com/reel/example2",
      revisionNotes: ""
    },
    {
      id: "PRJ-1044",
      coupleName: "Megha & Rohit",
      weddingDate: "2026-03-20",
      clientStudio: "Elite Weddings",
      editorId: 5,
      deliveryDeadline: "2026-05-20",
      videoType: "Full Film (45 mins)",
      priority: "medium",
      paymentStatus: "unpaid",
      progress: 10,
      status: "new-booking",
      revisions: 0,
      totalValue: 5500,
      paidAmount: 0,
      editorCost: 2000,
      footageLink: "Pending upload from studio",
      songLinks: "TBD",
      clientInstructions: "Traditional chronological order. Include full vows.",
      referenceVideo: "",
      revisionNotes: ""
    },
    {
      id: "PRJ-1038",
      coupleName: "Kriti & Aman",
      weddingDate: "2026-02-14",
      clientStudio: "Love Story Films",
      editorId: 4,
      deliveryDeadline: "2026-04-20",
      videoType: "Highlight (6 mins)",
      priority: "high",
      paymentStatus: "partial",
      progress: 90,
      status: "revision-requested",
      revisions: 2,
      totalValue: 3000,
      paidAmount: 1500,
      editorCost: 1000,
      footageLink: "https://drive.google.com/drive/folders/kriti-aman-raw",
      songLinks: "Can't Help Falling in Love",
      clientInstructions: "Warm, vintage color grading.",
      referenceVideo: "https://vimeo.com/example3",
      revisionNotes: "Client wants to remove the dancing clip at 03:14 and replace with the ring exchange close-up."
    },
    {
      id: "PRJ-1040",
      coupleName: "Pooja & Karan",
      weddingDate: "2026-03-05",
      clientStudio: "Cinematic Vows Studio",
      editorId: 2,
      deliveryDeadline: "2026-04-25",
      videoType: "Teaser + Highlight",
      priority: "medium",
      paymentStatus: "paid",
      progress: 80,
      status: "pm-review",
      revisions: 0,
      totalValue: 3500,
      paidAmount: 3500,
      editorCost: 1200,
      footageLink: "https://drive.google.com/drive/folders/pooja-karan-raw",
      songLinks: "Ranjha",
      clientInstructions: "Focus heavily on the bride's solo shots.",
      referenceVideo: "",
      revisionNotes: "Awaiting PM approval."
    },
    {
      id: "PRJ-1035",
      coupleName: "Neha & Siddharth",
      weddingDate: "2026-01-22",
      clientStudio: "Moments Captures",
      editorId: 5,
      deliveryDeadline: "2026-03-22",
      videoType: "Full Film",
      priority: "low",
      paymentStatus: "paid",
      progress: 100,
      status: "delivered",
      revisions: 1,
      totalValue: 4000,
      paidAmount: 4000,
      editorCost: 1500,
      footageLink: "Archived",
      songLinks: "Multiple",
      clientInstructions: "Standard full coverage.",
      referenceVideo: "",
      revisionNotes: "Fixed audio levels in reception speeches."
    },
    {
      id: "PRJ-1045",
      coupleName: "Amrita & Arpan",
      weddingDate: "2026-06-10",
      clientStudio: "WedFusion Studios",
      editorId: null,
      deliveryDeadline: "2026-06-25",
      videoType: "Cinematic Highlight",
      priority: "high",
      paymentStatus: "paid",
      progress: 0,
      status: "new-booking",
      revisions: 0,
      totalValue: 2000,
      paidAmount: 2000,
      editorCost: 0,
      footageLink: "https://drive.google.com/drive/folders/arpan-amrita-raw",
      songLinks: "Perfect - Ed Sheeran",
      clientInstructions: "Create a beautiful cinematic highlight of our wedding.",
      referenceVideo: "",
      revisionNotes: "Awaiting editor assignment."
    }
  ],

  pipelineCols: [
    { id: "new-booking", title: "New Booking", color: "#6366F1" },
    { id: "footage-received", title: "Footage Received", color: "#8B5CF6" },
    { id: "editing-in-progress", title: "Editing In Progress", color: "#F59E0B" },
    { id: "on-hold", title: "On Hold", color: "#f59e0b" },
    { id: "pm-review", title: "PM Review", color: "#3B82F6" },
    { id: "sent-to-client", title: "Sent To Client", color: "#14B8A6" },
    { id: "revision-requested", title: "Revision Requested", color: "#EF4444" },
    { id: "final-export", title: "Final Export", color: "#F97316" },
    { id: "delivered", title: "Delivered", color: "#10B981" },
    { id: "completed", title: "Completed", color: "#22C55E" }
  ],

  monthlyRevenue: [
    { month: "Jan", revenue: 4500 },
    { month: "Feb", revenue: 5200 },
    { month: "Mar", revenue: 4800 },
    { month: "Apr", revenue: 6100 }
  ],

  revisions: [
    {
      id: "REV-001",
      projectId: "PRJ-1038",
      coupleName: "Kriti & Aman",
      projectName: "Highlight (6 mins)",
      clientName: "Love Story Films",
      round: 2,
      dateSubmitted: "2026-04-26",
      priority: "high",
      status: "pending",
      dueDate: "2026-04-28",
      editorId: 4,
      notes: [
        { timecode: "01:22", text: "Change the background music to something softer." },
        { timecode: "03:14", text: "Remove the dancing clip and replace with ring exchange close-up." },
        { timecode: "05:00", text: "Color grading looks a bit too cool, warm it up." }
      ],
      screenshot: "https://drive.google.com/example-screenshot1.png"
    },
    {
      id: "REV-002",
      projectId: "PRJ-1040",
      coupleName: "Pooja & Karan",
      projectName: "Teaser + Highlight",
      clientName: "Cinematic Vows Studio",
      round: 1,
      dateSubmitted: "2026-04-25",
      priority: "urgent",
      status: "in-progress",
      dueDate: "2026-04-27",
      editorId: 2,
      notes: [
        { timecode: "00:15", text: "Add the drone shot of the venue here." },
        { timecode: "00:45", text: "Audio is slightly out of sync with the vows." }
      ],
      screenshot: ""
    },
    {
      id: "REV-003",
      projectId: "PRJ-1035",
      coupleName: "Neha & Siddharth",
      projectName: "Full Film",
      clientName: "Moments Captures",
      round: 1,
      dateSubmitted: "2026-04-20",
      priority: "low",
      status: "completed",
      dueDate: "2026-04-22",
      editorId: 5,
      notes: [
        { timecode: "12:30", text: "Fix audio levels during reception speeches." }
      ],
      screenshot: ""
    }
  ],

  bookings: [
    {
      id: "BKG-001",
      coupleName: "Anjali & Siddharth",
      weddingDate: "2026-11-20",
      bookingDate: "2026-04-10",
      packageType: "Full Wedding Suite",
      clientName: "Love Story Films",
      baseValue: 4500,
      notes: "Destination wedding in Goa. Expect 3 days of coverage."
    },
    {
      id: "BKG-002",
      coupleName: "Riya & Kabir",
      weddingDate: "2026-06-25",
      bookingDate: "2026-04-15",
      packageType: "Teaser + Highlight",
      clientName: "Cinematic Vows Studio",
      baseValue: 2000,
      notes: "Local 1-day event. Fast turnaround requested."
    },
    {
      id: "BKG-003",
      coupleName: "Sanya & Rohan",
      weddingDate: "2026-05-15",
      bookingDate: "2026-04-20",
      packageType: "Highlight Only",
      clientName: "Moments Captures",
      baseValue: 1200,
      notes: "Just the reception."
    },
    {
      id: "BKG-004",
      coupleName: "Priya & Amit",
      weddingDate: "2026-08-10",
      bookingDate: "2026-04-05",
      packageType: "Full Film (Premium)",
      clientName: "Elite Weddings",
      baseValue: 5500,
      notes: "Requires drone ops and heavy color grading."
    }
  ],

  payments: [
    { id: "INV-1024", coupleName: "Ayesha & Rahul", type: "Highlight (5 mins)", total: 2500, paid: 2500, status: "paid", dueDate: "2026-04-20" },
    { id: "INV-1025", coupleName: "Sneha & Vikram", type: "Teaser (1 min)", total: 1500, paid: 750, status: "partial", dueDate: "2026-05-05" },
    { id: "INV-1026", coupleName: "Megha & Rohit", type: "Full Film", total: 5500, paid: 0, status: "overdue", dueDate: "2026-04-25" },
    { id: "INV-1027", coupleName: "Kriti & Aman", type: "Highlight (6 mins)", total: 3000, paid: 1500, status: "pending", dueDate: "2026-05-15" },
    { id: "INV-1028", coupleName: "Pooja & Karan", type: "Teaser + Highlight", total: 3500, paid: 3500, status: "paid", dueDate: "2026-04-28" }
  ],

  transactions: [
    { id: "TXN-8801", project: "Ayesha & Rahul", amount: 1250, date: "2 hours ago" },
    { id: "TXN-8802", project: "Pooja & Karan", amount: 3500, date: "Yesterday" },
    { id: "TXN-8803", project: "Sneha & Vikram", amount: 750, date: "3 days ago" },
    { id: "TXN-8804", project: "Arpan Dey", amount: 450, date: "5 days ago" }
  ]
};
