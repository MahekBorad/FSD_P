var a = ['raj','vihan','mahek','radha','read','cook','run']
function fun(x)
{
    var obj = {}
    obj[x[0]]=x[x.length-1]
    return obj
}
console.log(fun(a))