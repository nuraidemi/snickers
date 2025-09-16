 let school = [
{
    name: "Kerme-too", 
    year: "2000", 
},
{
    name: "Kerme-too",
    document: true, 
},
{
    name: "Kerme-too",
    count_schoolBoy: 40, 
},
];

school.forEach(
({ name, year = "0000", document = false, count_schoolBoy = 0 }) => {
    console.log(`Name: ${name ?? "Unknown"}`);
    console.log(`Year: ${year ?? "0000"}`);
    console.log(`Document: ${document ?? false}`);
    console.log(`Count School Boy: ${count_schoolBoy ?? 0}`);
}
);
