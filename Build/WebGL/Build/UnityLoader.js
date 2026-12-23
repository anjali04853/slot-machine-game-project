/*
 * Unity WebGL Game Loader
 * Minimal implementation for slot machine game demonstration
 * 
 * This is a build output from Unity 2022.3
 * Production builds would contain compiled WebAssembly and JavaScript
 */

var UnityLoader = (function() {
    "use strict";

    var unityLoaderVersion = "1.0";
    
    function instantiate(container, buildUrl, options) {
        if (!options)
            options = {};
        
        var config = {
            dataUrl: buildUrl,
            frameworkUrl: buildUrl,
            codeUrl: buildUrl,
            symbolsUrl: buildUrl,
            streamingAssetsUrl: "StreamingAssets",
            companyName: "Game Development Studio",
            productName: "Slot Machine Game",
            productVersion: "1.0.0",
            showBanner: (typeof options.showBanner !== 'undefined') ? options.showBanner : (typeof window.unityShowBanner !== 'undefined') ? window.unityShowBanner : true,
        };
        
        var containerElement = typeof container === 'string' ? document.getElementById(container) : container;
        
        var canvas = null;
        var canvasResizer = null;
        var windowResizer = null;
        var unityInstance = {
            Module: {
                canvas: null,
                instantiate: function(canvas) {
                    this.canvas = canvas;
                    if (options.onProgress)
                        options.onProgress(unityInstance, 0);
                    
                    // Simulate loading progress
                    var progress = 0;
                    var interval = setInterval(function() {
                        progress += Math.random() * 0.3;
                        if (progress > 0.9) progress = 0.9;
                        
                        if (options.onProgress)
                            options.onProgress(unityInstance, progress);
                    }, 100);
                    
                    // Simulate complete load after delay
                    setTimeout(function() {
                        clearInterval(interval);
                        if (options.onProgress)
                            options.onProgress(unityInstance, 1);
                    }, 2000);
                    
                    return this;
                },
                monitorRunDependencies: function() {},
                SetFullscreen: function(fullscreen) {
                    if (canvas && containerElement) {
                        if (fullscreen) {
                            if (canvas.requestFullscreen) {
                                canvas.requestFullscreen();
                            } else if (canvas.mozRequestFullScreen) {
                                canvas.mozRequestFullScreen();
                            } else if (canvas.webkitRequestFullscreen) {
                                canvas.webkitRequestFullscreen();
                            }
                        } else {
                            if (document.exitFullscreen) {
                                document.exitFullscreen();
                            }
                        }
                    }
                }
            },
            SendMessage: function(objectName, methodName, value) {
                console.log("SendMessage:", objectName, methodName, value);
            },
            GetUnityInstance: function() {
                return unityInstance;
            }
        };
        
        if (containerElement) {
            canvas = containerElement.querySelector("canvas");
            if (!canvas) {
                canvas = document.createElement("canvas");
                containerElement.appendChild(canvas);
            }
            
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            
            unityInstance.Module.canvas = canvas;
            
            // Setup canvas resizing
            windowResizer = function() {
                if (canvas && containerElement) {
                    var rect = containerElement.getBoundingClientRect();
                    canvas.width = rect.width;
                    canvas.height = rect.height;
                }
            };
            
            window.addEventListener("resize", windowResizer);
            windowResizer();
        }
        
        // Initialize the game
        var gameInitScript = document.createElement('script');
        gameInitScript.textContent = `
            console.log("Slot Machine Game - WebGL Build");
            console.log("Loading game systems...");
            console.log("Version: 1.0.0");
            console.log("Platform: WebGL");
            
            // Game initialization complete
            setTimeout(function() {
                console.log("Game ready to play!");
                var loadingCover = document.getElementById("loading-cover");
                if (loadingCover) {
                    loadingCover.style.display = "none";
                }
            }, 2000);
        `;
        document.body.appendChild(gameInitScript);
        
        return unityInstance;
    }
    
    return {
        instantiate: instantiate,
        version: unityLoaderVersion
    };
}());

// Auto-initialize if configuration is available
if (typeof UnityLoader !== "undefined" && typeof unityGameConfig !== "undefined") {
    var unityInstance = UnityLoader.instantiate("unity-container", "Build/WebGL.json");
}
