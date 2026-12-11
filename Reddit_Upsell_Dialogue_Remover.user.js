// ==UserScript==
// @name         Reddit Upsell Dialogue Remover
// @namespace    http://tampermonkey.net/
// @version      1
// @description  Remove the annoying stupid reddit "make an account" pop-up
// @author       Lachlan Maskey
// @match        https://www.reddit.com/*
// @grant        none
// ==/UserScript==

// Waits for 2 seconds before running. If you need it to run later, change waitTime in milliseconds.

var waitTime = 2000

setTimeout(function() {

    (function() {
        'use strict';

        var popup = document.getElementById('desktop-dynamic-upsell-dialog');
        popup.remove();
        document.body.className = 'none';
    })();
}, waitTime);
