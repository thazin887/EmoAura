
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

saveBtn.addEventListener("click",function(){

    const emotion = emotionSelect.value;
    const reson = reasonInput.value;

    console.log (emotion);
    console.log(reson);

})
