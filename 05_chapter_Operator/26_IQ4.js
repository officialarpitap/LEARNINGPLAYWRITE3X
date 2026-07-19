let responseTime = 850;  // ms
let sla = 1000;          // ms
let slaStatus = responseTime <= sla ? "Within SLA ✅" : "SLA breached ❌";
console.log(`Response: ${responseTime}ms — ${slaStatus}`);
// Template Literal
console.log(`What is the SLA time ? - ${sla}`);



let math = 80;
let science = 90;

let Pass = math <=science ? "Pass ✅" : "Fail ❌";
console.log(`Prachi is ${Pass} in the math exam.`);