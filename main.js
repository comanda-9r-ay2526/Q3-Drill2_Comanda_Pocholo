function getSum(){
            let b = document.getElementById("base").value;
            let h = document.getElementById("height").value;
            let ans =  (b * h) / 2;

            document.getElementById("result").value = ans;
        }