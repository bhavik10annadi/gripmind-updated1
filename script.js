function askAI() {
            const input = document.getElementById('userInput');
            const display = document.getElementById('chat-display');
            const text = input.value.trim().toLowerCase();
            
            if (text === "") return;

            // Add User Bubble
            display.innerHTML += `<div class="bubble user">${input.value}</div>`;
            
            // AI Logic
            let reply = "I'm specialized in GripMind tools. Ask me about materials, pencil grips, or assembly!";
            
            if (text.includes("material")) reply = "For the Utensil Holder, use **TPU** (flexible). For the Jar Opener, **PLA** is better for strength.";
            if (text.includes("pencil")) reply = "The Pencil Grip works best with a 0.2mm layer height and 15% infill for comfort.";
            if (text.includes("jar") || text.includes("opener")) reply = "The Jar Opener needs at least 3 walls (perimeters) to handle the torque!";
            if (text.includes("hello") || text.includes("hi")) reply = "Hi there! I'm ready to help you with your assistive technology project.";

            // Add AI Bubble with "Thinking" delay
            setTimeout(() => {
                display.innerHTML += `<div class="bubble ai"><b>AI:</b> ${reply}</div>`;
                display.scrollTop = display.scrollHeight;
            }, 600);

            input.value = "";
            display.scrollTop = display.scrollHeight;
        }

        // Allow 'Enter' key to send message
        document.getElementById('userInput').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') askAI();
        });