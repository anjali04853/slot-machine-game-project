function UnityProgress(unityInstance, progress) {
    if (!unityInstance.Module)
        return;
    if (!unityInstance.Module.monitorRunDependencies)
        unityInstance.Module.monitorRunDependencies = function() {};
    unityInstance.Module.monitorRunDependencies(progress);

    if (progress === 0) {
        document.getElementById("loading-cover").style.display = "flex";
    }
    if (progress === 1) {
        setTimeout(function() {
            document.getElementById("loading-cover").style.display = "none";
        }, 1000);
    }

    if (typeof progress !== "number")
        return;
    if (progress && progress > 0 && progress < 1) {
        document.getElementById("progress-bar").style.width = (progress * 100) + "%";
        document.getElementById("loading-text").textContent = "Loading... " + Math.round(progress * 100) + "%";
    }
}
