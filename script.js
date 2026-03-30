document.writeln("Hello, JS !<br/>");

var pi = 3.14;
let R = 10;
let S = pi*R*R;
document.writeln("Diện tích hình tròn: " + S + "<br/>");

if(R>0){
    S = pi*R*R;
    document.writeln("DT hình tròn: " + S + "<br/>");
}else
    document.writeln("Không phải là hình tròn");

let n = 10;
let Sum = 0;
for(let i=1; i<=n; i++)
    Sum += i;
document.writeln("1+...+"+n+"="+Sum);

function CheckTriangle(a, b, c){
    if(a+b>c && b+c>a && c+a>b)
        return true;
    else
        return false;
}
let p = 3, q = 4, r = 5;
if(CheckTriangle(p, q, r))
    document.writeln("<br/>Là tam giác!");