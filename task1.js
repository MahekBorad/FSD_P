var a = ['raj','vihan','mahek','radha','read','cook','run']
var obj = {}
function fun(x)
{
    obj[x[0]]=x[x.length-1]
    return obj
}
fun(a)
console.log(obj)