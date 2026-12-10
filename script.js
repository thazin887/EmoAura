
const emotionSelect = document.querySelector("#emotion");
const continueBtn = document.querySelector("#continueBtn");
const message = document.querySelector("#message");
const reasonForm = document.querySelector("#reasonForm");
const saveBtn = document.querySelector("#saveBtn");
const reasonInput = document.querySelector("#reason");


// When the user selects an emotion
emotionSelect.addEventListener("change", function () {
    if (emotionSelect.value === "") {
        continueBtn.disabled =true;
         
    } else {
        continueBtn.disabled = false;

    }

    message.textContent = "";
   
});

// When the user clicks Continue
continueBtn.addEventListener("click", function () {
    const emotion = emotionSelect.value;

    if (emotion !== "")
        {
        message.textContent =
            ` You are feeling ${emotion} today.`;
            reasonForm.hidden = false;
    }
});


const records=JSON.parse(localStorage.getItem("emotionRecords")) ||[];
saveBtn.addEventListener("click",function(){

    const emotion = emotionSelect.value;
    const reason = reasonInput.value.trim();

    if ( reason === ""){
        alert("Please Enter a reason!");
        return;

    }
    const now = new Date();
    const date = now.toLocaleDateString("ja-JP");
    const time = now.toLocaleTimeString("ja-JP"); 

    const record ={emotion:emotion,
                    reason:reason,
                    date:date,
                    time:time,
        };

    records.push(record);
    localStorage.setItem("emotionRecords",JSON.stringify(records));
    console.log(records);


});
