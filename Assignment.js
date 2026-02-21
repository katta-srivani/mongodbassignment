users
codekata
attendance
topics
tasks
company_drives
mentors


//* 1.users
db.createCollection("users")

db.users.insertMany([
  { name: "Srivani", email: "srivani@gmail.com" },
  { name: "Ravi", email: "ravi@gmail.com" },
  { name: "Anjali", email: "anjali@gmail.com" },
  { name: "Veeru", email: "veeru@gmail.com" }   
])
//*codekata
db.createCollection("codekata")

db.codekata.insertMany([
  { name: "Srivani", solvedProblems: 50 },
  { name: "Veeru", solvedProblems: 85 },
  { name: "Anjali", solvedProblems: 40 },
  { name: "Ravi", solvedProblems: 65 }
])
db.createCollection("attendance")

db.attendance.insertMany([
  { name: "Srivani", topic: "MongoDB", status: "Present", date: ISODate("2020-10-20") },
  { name: "Veeru", topic: "MongoDB", status: "Absent", date: ISODate("2020-10-20") },
  { name: "Anjali", topic: "MongoDB", status: "Absent", date: ISODate("2020-10-20") },
  { name: "Ravi", topic: "MongoDB", status: "Present", date: ISODate("2020-10-20") }
])
db.createCollection("topics")

db.topics.insertMany([
  { topicName: "React", status: "Completed", date: ISODate("2026-01-10") },
  { topicName: "Javascript", status: "Completed", date: ISODate("2025-12-22") },
  { topicName: "HTML", status: "Completed", date: ISODate("2025-10-10") },
  { topicName: "CSS", status: "Completed", date: ISODate("2025-11-07") },
  { topicName: "Tailwind CSS", status: "Completed", date: ISODate("2025-11-16") },
  { topicName: "MySQL", status: "Completed", date: ISODate("2026-02-16") },
  { topicName: "NodeJS", status: "Incomplete", date: null }
])

db.createCollection("tasks")

db.tasks.insertMany([
  {
    topicName: "React",
    taskName: "Build Todo App",
    status: "Submitted",
    date: ISODate("2026-01-11")
  },
  {
    topicName: "Javascript",
    taskName: "Array Methods Practice",
    status: "Submitted",
    date: ISODate("2025-12-23")
  },
  {
    topicName: "HTML",
    taskName: "Create Portfolio Page",
    status: "Not Submitted",
    date: ISODate("2025-10-11")
  },
  {
    topicName: "CSS",
    taskName: "Flexbox Layout Design",
    status: "Submitted",
    date: ISODate("2025-11-08")
  },
  {
    topicName: "MySQL",
    taskName: "Write Join Queries",
    status: "Not Submitted",
    date: ISODate("2026-02-17")
  }
])
db.createCollection("company_drives")

db.company_drives.insertMany([
  {
    companyName: "Infosys",
    driveDate: ISODate("2020-10-20"),
    appearedStudents: ["Srivani", "Veeru"]
  },
  {
    companyName: "TCS",
    driveDate: ISODate("2020-10-28"),
    appearedStudents: ["Anjali", "Ravi"]
  },
  {
    companyName: "Wipro",
    driveDate: ISODate("2020-11-05"),
    appearedStudents: ["Veeru"]
  }
])
db.createCollection("mentors")

db.mentors.insertMany([
  { name: "Ramesh", expertise: "Frontend", menteeCount: 18 },
  { name: "Suresh", expertise: "Backend", menteeCount: 12 },
  { name: "Lavanya", expertise: "Database", menteeCount: 22 }
])

// 1)Find all the topics and tasks which are thought in the month of October
query:db.topics.find({
  date: {
    $gte: ISODate("2025-10-01"),
    $lt: ISODate("2025-11-01")
  }
})
output:[
  {
    topicName: "HTML",
    status: "Completed",
    date: ISODate("2025-10-10")
  }
]
query:db.tasks.find({
  date: {
    $gte: ISODate("2025-10-01"),
    $lt: ISODate("2025-11-01")
  }
})
output:[
  {
    topicName: "HTML",
    taskName: "Create Portfolio Page",
    status: "Not Submitted",
    date: ISODate("2025-10-11")
  }
]

//2)Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020
query:db.company_drives.find({
  driveDate: {
    $gte: ISODate("2020-10-15"),
    $lte: ISODate("2020-10-31")
  }
})
output:[
  {
    companyName: "Infosys",
    driveDate: ISODate("2020-10-20"),
    appearedStudents: ["Srivani", "Veeru"]
  },
  {
    companyName: "TCS",
    driveDate: ISODate("2020-10-28"),
    appearedStudents: ["Anjali", "Ravi"]
  }
]

//3)Find all the company drives and students who are appeared for the placement.
query:db.company_drives.find(
  {},
  {
    _id: 0,
    companyName: 1,
    appearedStudents: 1
  }
)
output:[
  {
    companyName: "Infosys",
    appearedStudents: ["Srivani", "Veeru"]
  },
  {
    companyName: "TCS",
    appearedStudents: ["Anjali", "Ravi"]
  },
  {
    companyName: "Wipro",
    appearedStudents: ["Veeru"]
  }
]
//4)Find the number of problems solved by the user in codekata
query:db.codekata.find(
  {},
  {
    _id: 0,
    name: 1,
    solvedProblems: 1
  }
)
output:[
  { name: "Srivani", solvedProblems: 50 },
  { name: "Veeru", solvedProblems: 85 },
  { name: "Anjali", solvedProblems: 40 },
  { name: "Ravi", solvedProblems: 65 }
]
//5)Find all the mentors with who has the mentee's count more than 15
query:db.mentors.find(
  { menteeCount: { $gt: 15 } },
  { _id: 0 }
)
output:[
  { name: "Ramesh", expertise: "Frontend", menteeCount: 18 },
  { name: "Lavanya", expertise: "Database", menteeCount: 22 }
]

//6)Find the number of users who are absent and task is not submitted  between 15 oct-2020 and 31-oct-2020
query:db.attendance.aggregate([
  {
    $match: {
      status: "Absent",
      date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      }
    }
  },
  {
    $lookup: {
      from: "tasks",
      localField: "topic",
      foreignField: "topicName",
      as: "taskInfo"
    }
  },
  {
    $unwind: "$taskInfo"
  },
  {
    $match: {
      "taskInfo.status": "Not Submitted"
    }
  },
  {
    $count: "totalStudents"
  }
])
output:[
  { totalStudents: 1 }
]