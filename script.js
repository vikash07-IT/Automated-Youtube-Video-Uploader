document
.getElementById("uploadBtn")
.addEventListener("click", uploadVideo);

async function uploadVideo() {

    const file =
    document
    .getElementById("videoFile")
    .files[0];

    if(!file){
        alert("Please select a video");
        return;
    }

    const formData = new FormData();

    formData.append("video", file);

    document
    .getElementById("status")
    .innerText = "Uploading...";

    try {

        const response =
        await fetch(
            "https://vikkun8n.app.n8n.cloud/webhook/memories",
            {
                method: "POST",
                body: formData
            }
        );

        const result =
        await response.text();

        document
        .getElementById("status")
        .innerText =
        "Workflow Started Successfully";

        console.log(result);

    } catch(error){

        document
        .getElementById("status")
        .innerText =
        "Upload Failed";

        console.error(error);
    }
}