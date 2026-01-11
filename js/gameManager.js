class GameManager {
    constructor() {
        this.quizData = {
            1: [
                { question: 'What does this code print?<br><pre><code>print("Hello" * 3)</code></pre>', options: ['HelloHelloHello', 'Hello*3', 'Hello 3', 'Hello Hello Hello'], correct: 0 },
                { question: 'What happens with this code?<br><pre><code># print("Ready to race")</code></pre>', options: ['It prints the message', 'It shows an error', 'It prints nothing', 'It repeats the message'], correct: 2 },
                { question: 'If you run:<br><pre><code>print("Full speed!")</code></pre><br>What happens?', options: ['It prints the text', 'It causes an error', 'It repeats the text', 'The program does not run'], correct: 0 },
                { question: 'What does the `print()` function do?', options: ['Stores information', 'Displays text or results', 'Deletes data', 'Repeats an action'], correct: 1 },
                { question: 'What will this print?<br><pre><code>print(5 + 5)</code></pre>', options: ['55', '10', '"5 + 5"', 'Error'], correct: 1 },
                { question: 'What happens with this code?<br><pre><code>print("5" + "5")</code></pre>', options: ['55', '10', 'Error', '"10"'], correct: 0 },
                { question: 'What is the `#` symbol used for in Python?', options: ['Multiplying', 'Writing comments', 'Dividing', 'Creating text'], correct: 1 },
                { question: 'What does this code print?<br><pre><code>print("Finish", "line")</code></pre>', options: ['Finish line', '"Finish line"', 'Finish,line', 'Error'], correct: 0 },
                { question: 'Which function shows something on the screen?', options: ['write()', 'display()', 'print()', 'show()'], correct: 2 },
                { question: 'What type of language is Python?', options: ['Low level', 'High level', 'Machine language', 'Binary'], correct: 1 }
            ],
            2: [
                { question: 'What does a `for` loop do?', options: ['Runs code once', 'Repeats actions', 'Deletes variables', 'Stops the program'], correct: 1 },
                { question: 'What does this print?<br><pre><code>for i in range(3):\n    print("🏎️")</code></pre>', options: ['One time', 'Three times', 'Four times', 'Error'], correct: 1 },
                { question: 'In `range(5)`, how many laps does the car take?', options: ['4', '5', '6', '0'], correct: 1 },
                { question: 'Which loop repeats while its condition is true?', options: ['if', 'for', 'while', 'loop'], correct: 2 },
                { question: 'What does this print?<br><pre><code>for lap in range(2):\n    print("Lap", lap)</code></pre>', options: ['Lap 1', 'Lap 0 and 1', 'Lap 2', 'Error'], correct: 1 },
                { question: 'What happens if a `while` loop never changes its condition?', options: ['It runs forever', 'It throws an error', 'It runs once', 'It never starts'], correct: 0 },
                { question: 'Which keyword exits a loop?', options: ['stop', 'break', 'exit', 'quit'], correct: 1 },
                { question: 'What does `continue` do?', options: ['Stops everything', 'Skips one lap and keeps going', 'Restarts the loop', 'Closes the program'], correct: 1 },
                { question: 'What does this code do?<br><pre><code>for i in range(3):\n    pass</code></pre>', options: ['Error', 'Does nothing', 'Prints something', 'Never repeats'], correct: 1 },
                { question: 'Which phrase creates an infinite loop?', options: ['while True', 'for forever', 'loop()', 'endless'], correct: 0 }
            ],
            3: [
                { question: 'Level 3 – Infinite Laps (Loops): What is a `for` loop used for in Python?', options: ['To make decisions', 'To repeat instructions', 'To store data', 'To print text'], correct: 1 },
                { question: 'Which loop is used when you don’t know how many times something will repeat?', options: ['for', 'if', 'while', 'print'], correct: 2 },
                { question: 'What does `range(5)` do in a `for` loop?', options: ['Repeats 5 times', 'Starts at 1 and ends at 5', 'Repeats forever', 'Causes an error'], correct: 0 },
                { question: 'Which keyword stops a loop immediately?', options: ['stop', 'end', 'break', 'exit'], correct: 2 },
                { question: 'Which keyword skips the current loop iteration?', options: ['pass', 'skip', 'continue', 'next'], correct: 2 },
                { question: 'Which loop can become infinite if not controlled correctly?', options: ['for', 'while', 'if', 'print'], correct: 1 },
                { question: 'What is a nested loop?', options: ['A loop with errors', 'A loop inside another loop', 'An infinite loop', 'A loop without a condition'], correct: 1 },
                { question: 'What is a required part of a `while` loop?', options: ['A function', 'A list', 'A condition', 'A dictionary'], correct: 2 },
                { question: 'What does this code do?<br><pre><code>for i in range(3):\n    print(i)</code></pre>', options: ['Prints 1, 2, 3', 'Prints 0, 1, 2', 'Prints the same number three times', 'Causes an error'], correct: 1 },
                { question: 'Why are loops useful?', options: ['To decorate code', 'To repeat tasks', 'To create variables', 'To delete data'], correct: 1 }
            ],
            4: [
                { question: 'Level 4 – Pit Stops & Power-Ups (Functions & Data Structures): What is the purpose of a function?', options: ['To repeat code without copying it', 'To create loops', 'To make decisions', 'To delete variables'], correct: 0 },
                { question: 'Which keyword is used to define a function in Python?', options: ['function', 'def', 'fun', 'method'], correct: 1 },
                { question: 'What does `return` do in a function?', options: ['Prints a value', 'Stores data', 'Sends back a result', 'Repeats the function'], correct: 2 },
                { question: 'What is a list?', options: ['A single value', 'An ordered collection of values', 'A condition', 'A function'], correct: 1 },
                { question: 'Which symbols are used to create a list?', options: ['{ }', '( )', '[ ]', '< >'], correct: 2 },
                { question: 'What is a dictionary in Python?', options: ['A list of numbers', 'A collection of key–value pairs', 'A loop', 'A special function'], correct: 1 },
                { question: 'Which symbol separates keys and values in a dictionary?', options: ['=', ';', ':', ','], correct: 2 },
                { question: 'Why are functions useful?', options: ['They make code longer', 'They make code confusing', 'They make code reusable', 'They cause errors'], correct: 2 },
                { question: 'What is a parameter?', options: ['An error', 'A value passed into a function', 'A loop', 'A comment'], correct: 1 },
                { question: 'What is a good programming practice?', options: ['Avoid using functions', 'Repeat the same code', 'Use clear names', 'Never comment'], correct: 2 }
            ],
            5: [
                { question: 'Level 5 – Grand Prix Final (Projects & Best Practices): What is a programming project?', options: ['A single command', 'A complete program', 'An error', 'A comment'], correct: 1 },
                { question: 'Why is testing a program important?', options: ['To make it longer', 'To find errors', 'To slow it down', 'To delete code'], correct: 1 },
                { question: 'What does debugging mean?', options: ['Deleting everything', 'Finding and fixing errors', 'Copying code', 'Running without checking'], correct: 1 },
                { question: 'What should you do before submitting a project?', options: ['Not test it', 'Run it once', 'Review it several times', 'Delete it'], correct: 2 },
                { question: 'What is considered a best practice?', options: ['Messy code', 'Unclear variable names', 'Clean and readable code', 'No comments'], correct: 2 },
                { question: 'Why are comments important?', options: ['To make code look nice', 'To understand the code better', 'To increase file size', 'To break the program'], correct: 1 },
                { question: 'What should a good program do?', options: ['Be complicated', 'Work correctly', 'Have many errors', 'Be very long'], correct: 1 },
                { question: 'What should you do if your program fails?', options: ['Give up', 'Ignore it', 'Review the code', 'Delete Python'], correct: 2 },
                { question: 'What does integrating knowledge mean?', options: ['Using only one concept', 'Using everything learned together', 'Copying from the internet', 'Avoiding functions'], correct: 1 },
                { question: 'What does finishing the Grand Prix Final show?', options: ['Luck', 'Memory', 'Computational thinking', 'Fast typing'], correct: 2 }
            ]
        };

        this.screens = {
            welcome: document.getElementById('welcome-screen'),
            'python-importance': document.getElementById('python-importance'),
            story: document.getElementById('story-screen'),
            theory: document.getElementById('theory-screen'),
            'level-1-intro': document.getElementById('level-intro-screen'),
            'level-2-intro': document.getElementById('level-2-intro-screen'),
            'level-3-intro': document.getElementById('level-3-intro-screen'),
            'level-4-intro': document.getElementById('level-4-intro-screen'),
            'level-5-intro': document.getElementById('level-5-intro-screen'),
            'level-6-intro': document.getElementById('level-6-intro-screen'),
            quiz: document.getElementById('quiz-screen'),
            'level-complete': document.getElementById('level-complete-screen'),
            map: document.getElementById('map-screen')
        };

        this.currentLevel = 1;
        this.levels = [
            { id: 1, name: 'Python Fundamentals', unlocked: true },
            { id: 2, name: 'Loops and Flow Control', unlocked: false },
            { id: 3, name: 'Conditions and Logic', unlocked: false },
            { id: 4, name: 'Variables and Types', unlocked: false },
            { id: 5, name: 'Functions and Data Input', unlocked: false },
            { id: 6, name: 'Debugging Errors', unlocked: false }
        ];

        this.engine = null;
        this.car = null;
        this.currentScreen = null;
        this.timerInterval = null;
        this.questions = [];
        this.score = 0;
        this.currentQuestionIndex = 0;
        this.semaphore = document.getElementById('race-semaphore');
        this.semaphoreLights = this.semaphore ? Array.from(this.semaphore.querySelectorAll('.light')) : [];
        this.startButton = document.getElementById('taskbar-start');
        this.backButton = document.getElementById('taskbar-back');
        this.pauseButton = document.getElementById('taskbar-pause');
        this.remainingTime = 0;
        this.isTimerPaused = false;
        this.levelMapEl = document.getElementById('level-map');

        this.init();
    }

    init() {
        this.engine = new GameEngine('game-canvas');
        this.car = this.engine.createCar(
            this.engine.width / 2,
            this.engine.height - 100,
            '#ff3366'
        );

        this.setupEventListeners();
        this.setupTaskbar();
        this.showScreen('welcome');
        this.updateLevelButtons();
        this.updateSemaphore('theory');
        this.updatePauseButtonState(true, 'Pause Timer', true);
        this.renderLevelMap();
    }

    setupEventListeners() {
        const startButton = document.getElementById('start-btn');
        if (startButton) {
            startButton.addEventListener('click', () => {
                this.showScreen('python-importance');
                this.animateCarToCenter();
            });
        }

        const continueButton = document.getElementById('continue-btn');
        if (continueButton) {
            continueButton.addEventListener('click', () => {
                this.showScreen('story');
                this.animateCarToCenter();
            });
        }

        const startLearningButton = document.getElementById('start-learning');
        if (startLearningButton) {
            startLearningButton.addEventListener('click', () => {
                this.startLevel(this.currentLevel);
            });
        }

        const levelStartButtons = [
            { id: 'start-level-2-btn', level: 2 },
            { id: 'start-level-3-btn', level: 3 },
            { id: 'start-level-4-btn', level: 4 },
            { id: 'start-level-5-btn', level: 5 },
            { id: 'start-level-6-btn', level: 6 }
        ];

        levelStartButtons.forEach(({ id, level }) => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => {
                    this.showScreen('theory', { level });
                });
            }
        });

        document.querySelectorAll('.level-btn').forEach((btn) => {
            btn.addEventListener('click', (event) => {
                const level = parseInt(event.currentTarget.dataset.level, 10);
                if (this.levels[level - 1] && this.levels[level - 1].unlocked) {
                    this.startLevel(level, { skipMap: true });
                }
            });
        });

        window.addEventListener('resize', () => {
            if (this.engine) {
                this.engine.width = this.engine.canvas.width = window.innerWidth;
                this.engine.height = this.engine.canvas.height = window.innerHeight;
                this.engine.render();
            }
        });
    }

    setupTaskbar() {
        if (this.startButton) {
            this.startButton.addEventListener('click', () => this.showScreen('welcome'));
        }

        if (this.backButton) {
            this.backButton.addEventListener('click', () => this.showScreen('story'));
        }

        if (this.pauseButton) {
            this.pauseButton.addEventListener('click', () => this.toggleTimerPause());
        }
    }

    updateLevelButtons() {
        const levelButtons = document.querySelectorAll('.level-btn');
        levelButtons.forEach((button) => {
            const level = parseInt(button.dataset.level, 10);
            const levelData = this.levels[level - 1];

            if (levelData && levelData.unlocked) {
                button.classList.remove('locked');
                button.disabled = false;
            } else {
                button.classList.add('locked');
                button.disabled = true;
            }
        });

        this.renderLevelMap();
    }

    showScreen(screenId, data = {}) {
        Object.values(this.screens).forEach((screen) => {
            if (screen) {
                screen.classList.remove('active');
            }
        });

        const targetScreen = this.screens[screenId];
        if (!targetScreen) {
            return;
        }

        targetScreen.classList.add('active');
        this.currentScreen = screenId;

        switch (screenId) {
            case 'theory':
                this.loadTheoryContent(data.level || this.currentLevel);
                this.updateSemaphore('theory');
                this.updatePauseButtonState(true, 'Pause Timer', true);
                this.highlightActiveNode();
                break;
            case 'level-1-intro':
            case 'level-2-intro':
            case 'level-3-intro':
            case 'level-4-intro':
            case 'level-5-intro':
            case 'level-6-intro':
                this.loadLevelIntro(data.level || this.currentLevel);
                this.updateSemaphore('theory');
                this.updatePauseButtonState(true, 'Pause Timer', true);
                this.highlightActiveNode();
                break;
            case 'quiz':
                this.loadQuizQuestions(data.level || this.currentLevel);
                this.updateSemaphore('quiz');
                this.updatePauseButtonState(false, 'Pause Timer', false);
                break;
            case 'challenge':
                this.loadChallenge(data.level || this.currentLevel);
                this.updateSemaphore('challenge');
                this.updatePauseButtonState(false, 'Pause Timer', false);
                break;
            case 'level-complete':
                this.showLevelComplete(data);
                this.updateSemaphore('complete');
                this.updatePauseButtonState(true, 'Pause Timer', true);
                this.renderLevelMap();
                break;
            case 'map':
                this.updateSemaphore('map');
                this.updatePauseButtonState(true, 'Pause Timer', true);
                break;
            default:
                break;
        }

        this.animateScreenTransition(targetScreen);
    }

    animateScreenTransition(screen) {
        if (!screen) {
            return;
        }

        screen.style.animation = 'none';
        void screen.offsetWidth;
        screen.style.animation = 'fadeIn 0.5s ease-out';

        if (this.engine) {
            this.engine.createParticles(
                this.engine.width / 2,
                this.engine.height / 2,
                80,
                '#ffffff',
                { speed: 3, size: 2, life: 800 }
            );
        }
    }

    animateCarToCenter() {
        if (!this.engine || !this.car) {
            return;
        }

        this.car.x = this.engine.width / 2;
        this.car.y = this.engine.height - 100;
        this.car.rotation = 0;
        this.car.speed = 0;

        this.engine.createParticles(
            this.car.x,
            this.car.y,
            40,
            '#ff9900',
            { speed: 2, size: 3, life: 1200 }
        );
    }

    startLevel(levelNumber, options = {}) {
        const { skipMap = false } = options;

        this.currentLevel = levelNumber;

        if (!skipMap && levelNumber === 1) {
            this.showScreen('map', { level: levelNumber });
            return;
        }

        if (levelNumber === 1) {
            this.showScreen('theory', { level: levelNumber });
        } else {
            this.showScreen(`level-${levelNumber}-intro`, { level: levelNumber });
        }
    }

    loadLevelIntro(level) {
        const levelNames = {
            1: 'Level 1 – Python Fundamentals',
            2: 'Level 2 – Loops and Flow Control',
            3: 'Level 3 – Conditions and Logic',
            4: 'Level 4 – Variables and Types',
            5: 'Level 5 – Functions and Data Input',
            6: 'Level 6 – Debugging Errors'
        };

        const levelIcons = {
            1: 'fas fa-flag-checkered',
            2: 'fas fa-redo',
            3: 'fas fa-brain',
            4: 'fas fa-cogs',
            5: 'fas fa-lightbulb',
            6: 'fas fa-wrench'
        };

        const levelSubtitles = {
            1: 'Engine on, driver ⚡',
            2: 'Welcome to the infinite circuit 🌀',
            3: 'The track changes, the mind decides 🏎️💨',
            4: 'Every piece of data matters 🔩',
            5: 'Your crew is ready, pit chief 🧑‍🔧',
            6: 'Alert in the workshop! 🚨'
        };

        const levelDescriptions = {
            1: 'This is your first race in the coding world. Learn to control your machine, master the track, and program every move with precision.',
            2: "Here it's not enough to accelerate: you must keep the pace, repeat maneuvers, and exit the cycle at the right time. Only drivers who control the flow reach the finish line.",
            3: 'Traffic lights, obstacles, and rivals will test your logic. Think clearly to advance; hesitate and you lose. Use your conditions and dominate the race.',
            4: 'Fuel, speed, position—your variables are the key to performance. Learn to control them and use each type precisely. The driver who masters their data masters the track.',
            5: 'Create functions, give orders, receive information. You are the strategist coordinating every part of the car. Races are won with intelligence, not just speed.',
            6: "The engine failed; something went wrong. But a true driver never gives up: analyze, repair, and hit the gas again. Errors don't stop you—they make you faster 🏆"
        };

        const titleEl = document.getElementById('level-intro-title');
        const subtitleEl = document.getElementById('level-intro-subtitle');
        const descriptionEl = document.getElementById('level-intro-description');
        const iconEl = document.getElementById('level-intro-icon');

        if (titleEl) {
            titleEl.textContent = levelNames[level];
        }
        if (subtitleEl) {
            subtitleEl.textContent = levelSubtitles[level];
        }
        if (descriptionEl) {
            descriptionEl.textContent = levelDescriptions[level];
        }
        if (iconEl) {
            iconEl.className = levelIcons[level];
        }
    }

    loadTheoryContent(level) {
        const theoryContent = {
            1: {
                title: '🏁 Level 1 – Python Fundamentals',
                cards: [
                    {
                        title: 'Python (the engine)',
                        content: 'Python is a high-level programming language, which means it uses words that are easy to understand. It lets us give the computer commands to do what we want, like printing messages, doing calculations, or moving a robot.',
                        example: 'print("Let\'s start!")\n\n💥 Output:\nLet\'s start!',
                        tips: ['Python = engine; without instructions, the car doesn\'t move.', 'Driver tip: imagine each line of code is a spark that lights the engine—if one is missing, it won\'t start!']
                    },
                    {
                        title: 'print() (the car horn)',
                        content: 'The print() function is used to show messages or results on the screen. It\'s like your car talking to tell you what it\'s doing.',
                        example: 'print("Let\'s go, driver!")\n\n💥 Output:\nLet\'s go, driver!',
                        tips: ['print() = the car\'s voice telling you what happens in the race.', 'Driver tip: quotation marks are like speakers—without them, the car can\'t talk.']
                    },
                    {
                        title: 'Comments (the pit crew strategy)',
                        content: 'Comments help you remember what your code does. They start with # and Python ignores them when running. They\'re like notes from the mechanics to the driver.',
                        example: '# Activate turbo on the next lap\nprint("Turbo ready!")\n\n💥 Output:\nTurbo ready!',
                        tips: ['Comment = strategy; clarifies your ideas without affecting code.', 'Driver tip: write comments so you don\'t forget why you did something—your future self will thank you!']
                    },
                    {
                        title: 'Syntax errors (dangerous curves)',
                        content: 'Syntax errors happen when you misspell a word or symbol. Python stops to warn you, just like a red flag on the track.',
                        example: 'print("Hello driver")  # Correct\nprint(Hello driver)   # Error\n\n💥 Output:\nSyntaxError: invalid syntax',
                        tips: ['Error = tight corner; fix it before you crash.', 'Driver tip: always read error messages—they tell you where you slipped!']
                    },
                    {
                        title: 'Running code (the ignition button)',
                        content: 'When you run your code (press "Run"), Python reads your instructions and sets them in motion—just like turning on the engine.',
                        example: 'print("Engine on!")\n\n💥 Output:\nEngine on!',
                        tips: ['Run = start the car.', 'Driver tip: before racing, make sure your code is complete—no one wins with half an engine!']
                    },
                    {
                        title: 'Uppercase and lowercase (the license plate)',
                        content: 'Python distinguishes between uppercase and lowercase letters, so Speed is not the same as speed.',
                        example: 'Name = "Mari"\nprint(name)  # Error\n\n💥 Output:\nNameError: name \'name\' is not defined',
                        tips: ['Case sensitive = different license plates; they must match exactly.', 'Driver tip: use the same style when writing to avoid confusing your team.']
                    },
                    {
                        title: 'Indentation (the racing line)',
                        content: 'Indentation is the spacing at the start of lines that shows which code belongs together.',
                        example: 'if True:\n    print("On the right track!")\n\n💥 Output:\nOn the right track!',
                        tips: ['Indentation = racing line; if you leave it, the code fails.', 'Driver tip: always use four spaces to stay in your lane.']
                    }
                ]
            },
            2: {
                title: '🌀 Level 2 – Loops',
                cards: [
                    {
                        title: 'What is a loop (laps on the track)',
                        content: 'A loop lets you repeat actions multiple times without writing them again. It\'s like doing laps on a track without rebuilding it each time.',
                        example: 'for i in range(3):\n    print("Lap", i + 1)\n\n💥 Output:\nLap 1\nLap 2\nLap 3',
                        tips: ['Loop = repeat without getting tired.', 'Driver tip: loops save time and prevent mistakes from writing too much.']
                    },
                    {
                        title: 'for (lap counter)',
                        content: 'The for loop repeats an action a specific number of times.',
                        example: 'for i in range(5):\n    print("Driver number", i, "is racing!")\n\n💥 Output:\nDriver number 0 is racing!\nDriver number 1 is racing!\nDriver number 2 is racing!\nDriver number 3 is racing!\nDriver number 4 is racing!',
                        tips: ['for = counts the laps.', 'Driver tip: use range(n) to tell Python how many laps to run.']
                    },
                    {
                        title: 'while (infinite fuel)',
                        content: "The while loop repeats actions while a condition is true, like a car that keeps going as long as it has fuel.",
                        example: 'lap = 1\nwhile lap <= 3:\n    print("Lap", lap)\n    lap += 1\n\n💥 Output:\nLap 1\nLap 2\nLap 3',
                        tips: ["while = keeps going while there's energy.", "Driver tip: make sure there's a condition to stop or you'll keep looping forever."]
                    },
                    {
                        title: 'range() (lap counter)',
                        content: 'range() generates a sequence of numbers used to count repetitions.',
                        example: 'for i in range(3):\n    print("Lap", i)\n\n💥 Output:\nLap 0\nLap 1\nLap 2',
                        tips: ['range() = lap counter.', 'Driver tip: it starts at 0 by default; if you want another start, use range(start, end).']
                    },
                    {
                        title: 'break (red flag)',
                        content: 'break stops the loop early.',
                        example: 'for i in range(5):\n    if i == 3:\n        break\n    print("Lap", i)\n\n💥 Output:\nLap 0\nLap 1\nLap 2',
                        tips: ['break = emergency brake.', 'Driver tip: use it when you want to stop the loop once a condition is met.']
                    },
                    {
                        title: 'continue (car turbo)',
                        content: 'continue skips one lap and keeps going.',
                        example: 'for i in range(5):\n    if i == 2:\n        continue\n    print("Lap", i)\n\n💥 Output:\nLap 0\nLap 1\nLap 3\nLap 4',
                        tips: ['continue = turbo that dodges obstacles.', 'Driver tip: avoid useless lines and keep racing.']
                    },
                    {
                        title: 'Nested loops (double track)',
                        content: 'You can put one loop inside another.',
                        example: 'for lap in range(2):\n    for turn in range(3):\n        print("Lap", lap, "Turn", turn)\n\n💥 Output:\nLap 0 Turn 0\nLap 0 Turn 1\nLap 0 Turn 2\nLap 1 Turn 0\nLap 1 Turn 1\nLap 1 Turn 2',
                        tips: ['Nested loop = double race track.', 'Driver tip: be careful—too many loops can slow your car down.']
                    }
                ]
            },
            3: {
                title: '⚙️ Level 3 – Functions and input',
                cards: [
                    {
                        title: 'Functions (the pit crew command)',
                        content: 'Functions let you group instructions so you can reuse them without rewriting the same code for every lap.',
                        example: 'def pit_stop():\n    print("Fuel crew ready!")\n\n💥 Output:\nFuel crew ready!',
                        tips: ['Functions keep your code organized like a pit strategy board.', 'Driver tip: Use clear function names so every mechanic knows the plan.']
                    },
                    {
                        title: 'def keyword (green light to start)',
                        content: 'Every function in Python starts with the keyword def, followed by the function name and parentheses.',
                        example: 'def launch():\n    print("Engine roar!")\n\nlaunch()\n\n💥 Output:\nEngine roar!',
                        tips: ['def tells Python you are defining a new routine.', 'Driver tip: Always include parentheses, even if you have no parameters.']
                    },
                    {
                        title: 'Parameters (fuel types)',
                        content: 'Parameters are placeholders for values you pass into a function, just like choosing the fuel type before the race.',
                        example: 'def set_speed(kmh):\n    print(f"Speed set to {kmh} km/h")\n\nset_speed(180)\n\n💥 Output:\nSpeed set to 180 km/h',
                        tips: ['Parameters make functions flexible.', 'Driver tip: Match the parameter order with the arguments you pass.']
                    },
                    {
                        title: 'Return values (telemetry back to HQ)',
                        content: 'A return statement sends data back to the caller so other parts of the program can use the result.',
                        example: 'def lap_time(minutes):\n    return minutes * 60\n\nprint(lap_time(2))\n\n💥 Output:\n120',
                        tips: ['return hands results to the next engineer in line.', 'Driver tip: Without return, your function hands back None by default.']
                    },
                    {
                        title: 'Input (radio from the driver)',
                        content: 'The input() function lets you collect information from the user in real time, like a message from the cockpit.',
                        example: 'name = input("Driver name: ")\nprint(f"Go, {name}!")\n\n💥 Output:\nGo, Mari!',
                        tips: ['input() always returns a string; convert it if you need numbers.', 'Driver tip: Show clear prompts so the driver knows what to answer.']
                    },
                    {
                        title: 'Docstrings (service manual)',
                        content: 'Docstrings describe what a function does, helping your future self and teammates understand the pit instructions.',
                        example: 'def turbo_boost():\n    """Activates a temporary speed boost."""\n    print("Turbo engaged!")\n\n💥 Output:\nTurbo engaged!',
                        tips: ['Use triple quotes for multi-line explanations.', 'Driver tip: Describe inputs, outputs, and side effects in your docstrings.']
                    },
                    {
                        title: 'Scope (garage access)',
                        content: 'Variables created inside a function belong to that function. They are locked in the garage unless you return them.',
                        example: 'def tune_engine():\n    status = "Optimal"\n    return status\n\nprint(tune_engine())\n\n💥 Output:\nOptimal',
                        tips: ['Respect scope to avoid accidental collisions between variables.', 'Driver tip: Use return if you need to share the variable outside the function.']
                    }
                ]
            },
            4: {
                title: '🔀 Level 4 – Conditions and logic',
                cards: [
                    {
                        title: 'if statements (race control)',
                        content: 'Conditional statements decide what happens next, just like race control reacting to track events.',
                        example: 'speed = 210\nif speed > 200:\n    print("Deploy aero mode!")\n\n💥 Output:\nDeploy aero mode!',
                        tips: ['Conditions evaluate to True or False.', 'Driver tip: Keep conditions clear so race control can react fast.']
                    },
                    {
                        title: 'else (backup plan)',
                        content: 'The else block runs when the if condition is False, giving you a fallback strategy.',
                        example: 'fuel = 30\nif fuel > 40:\n    print("Stay on track")\nelse:\n    print("Pit now!")\n\n💥 Output:\nPit now!',
                        tips: ['else has no condition; it simply catches everything else.', 'Driver tip: Use else for your safe fallback when the main plan fails.']
                    },
                    {
                        title: 'elif (decision chicane)',
                        content: 'elif lets you chain multiple conditions to handle several race scenarios cleanly.',
                        example: 'weather = "rain"\nif weather == "sunny":\n    print("Soft tires")\nelif weather == "rain":\n    print("Wet tires")\nelse:\n    print("Intermediates")\n\n💥 Output:\nWet tires',
                        tips: ['elif keeps logic tidy instead of nesting many if statements.', 'Driver tip: Order your elif blocks from most specific to least specific.']
                    },
                    {
                        title: 'Comparison operators (lap timers)',
                        content: 'Operators like ==, !=, >, and < compare values to help Python choose the correct lane.',
                        example: 'lap = 5\nif lap == 5:\n    print("Halfway there!")\n\n💥 Output:\nHalfway there!',
                        tips: ['Use == for equality, not =.', 'Driver tip: Combine comparisons with and/or to cover complex race rules.']
                    },
                    {
                        title: 'Logical operators (team strategy)',
                        content: 'and, or, and not combine conditions so you can check multiple track signals at once.',
                        example: 'fuel = 50\ntires_ok = True\nif fuel > 40 and tires_ok:\n    print("Push for fastest lap!")\n\n💥 Output:\nPush for fastest lap!',
                        tips: ['and requires both conditions; or needs just one.', 'Driver tip: Use parentheses to make complex strategies easy to read.']
                    },
                    {
                        title: 'Truthiness (green flag or red flag)',
                        content: 'In Python, many values evaluate to True or False without being explicit booleans—zero, empty lists, and empty strings are treated as False.',
                        example: 'pit_queue = []\nif not pit_queue:\n    print("Pit lane clear")\n\n💥 Output:\nPit lane clear',
                        tips: ['Truthy values behave like a green flag; falsy values stop the run.', 'Driver tip: Be mindful when using variables directly in conditions.']
                    },
                    {
                        title: 'Nested conditions (multi-layer tactics)',
                        content: 'You can place conditionals inside one another to handle precise race logic, but keep them readable.',
                        example: 'speed = 220\nweather = "dry"\nif speed > 200:\n    if weather == "dry":\n        print("Use DRS")\n\n💥 Output:\nUse DRS',
                        tips: ['Too many nested blocks can slow every mechanic down.', 'Driver tip: Extract complex logic into functions to keep the race plan clean.']
                    }
                ]
            },
            5: {
                title: '⚡ Level 5 – Variables and data types',
                cards: [
                    {
                        title: 'Data types (garage inventory)',
                        content: 'Python offers numbers, strings, booleans, lists, tuples, and more so you can store every part of the car.',
                        example: 'car_number = 77\ndriver = "Mari"\non_track = True\n\n💥 Output:\nNo direct output, but variables store different data types.',
                        tips: ['Choose the right type for the job.', 'Driver tip: Keep track of conversions when mixing types.']
                    },
                    {
                        title: 'Lists (crew roster)',
                        content: 'Lists hold ordered collections that you can modify, perfect for keeping track of pit crew tasks.',
                        example: 'crew = ["Jack", "Mia", "Leo"]\ncrew.append("Ava")\nprint(crew)\n\n💥 Output:\n["Jack", "Mia", "Leo", "Ava"]',
                        tips: ['Lists are mutable; you can add or remove items.', 'Driver tip: Use slicing to inspect sections of a long roster quickly.']
                    },
                    {
                        title: 'Tuples (fixed setup)',
                        content: 'Tuples store ordered data that cannot change—great for constants like track coordinates.',
                        example: 'start_line = (0, 0)\nprint(start_line)\n\n💥 Output:\n(0, 0)',
                        tips: ['Tuples protect data that should stay locked.', 'Driver tip: Use tuples for values that never change mid-race.']
                    },
                    {
                        title: 'Dictionaries (telemetry dashboard)',
                        content: 'Dictionaries map keys to values, letting you record metrics like tire temperature, fuel, and speed.',
                        example: 'telemetry = {"fuel": 45, "temp": 92}\nprint(telemetry["fuel"])\n\n💥 Output:\n45',
                        tips: ['Keys should be unique and descriptive.', 'Driver tip: Use dictionary methods like .items() to loop through data efficiently.']
                    },
                    {
                        title: 'Type casting (garage adapters)',
                        content: 'Casting converts data between types, like changing a string lap time into an integer.',
                        example: 'lap_time = "78"\nlap_seconds = int(lap_time)\nprint(lap_seconds)\n\n💥 Output:\n78',
                        tips: ['Always validate before casting to avoid crashes.', 'Driver tip: int(), str(), and float() are your everyday adapters.']
                    },
                    {
                        title: 'f-strings (sponsor decals)',
                        content: 'Formatted strings let you combine variables and text cleanly, perfect for dashboards and radio messages.',
                        example: 'speed = 210\nprint(f"Speed: {speed} km/h")\n\n💥 Output:\nSpeed: 210 km/h',
                        tips: ['f-strings are readable and efficient.', 'Driver tip: Use :.2f inside braces to format floating-point numbers.']
                    },
                    {
                        title: 'Mutable vs immutable (spare parts)',
                        content: 'Some types can change (lists), while others cannot (strings, tuples). Know which parts can be adjusted mid-race.',
                        example: 'tires = ["soft", "medium"]\ntires[0] = "hard"\nprint(tires)\n\n💥 Output:\n["hard", "medium"]',
                        tips: ['Understand mutability to avoid accidental side effects.', 'Driver tip: When you need a safe duplicate, copy mutable objects before modifying them.']
                    }
                ]
            },
            6: {
                title: '🧰 Level 6 – Debugging code',
                cards: [
                    {
                        title: 'Debugging mindset (race engineer)',
                        content: 'Debugging is the process of finding and fixing issues so the code-car runs smoothly.',
                        example: 'print("Checking sensors...")\n# Use logs to trace what happens\n\n💥 Output:\nChecking sensors...',
                        tips: ['Approach bugs with curiosity, not panic.', 'Driver tip: Reproduce the problem consistently before changing parts.']
                    },
                    {
                        title: 'Error messages (dashboard alerts)',
                        content: 'Python error messages point to the line and type of issue, just like warning lights on the dash.',
                        example: 'print("Lap time"\n\n💥 Output:\nSyntaxError: unexpected EOF while parsing',
                        tips: ['Read the full error—line numbers and descriptions guide the fix.', 'Driver tip: Focus on the first error; later ones might be side effects.']
                    },
                    {
                        title: 'try/except (safety barrier)',
                        content: 'Handle expected issues with try/except blocks so your program keeps running even if something goes wrong.',
                        example: 'try:\n    fuel = int(input("Fuel: "))\n    print(fuel)\nexcept ValueError:\n    print("Invalid fuel value")\n\n💥 Output:\nInvalid fuel value',
                        tips: ['Catch only the exceptions you can handle.', 'Driver tip: Log the original error so the team can review it later.']
                    },
                    {
                        title: 'Assertions (pre-race checklist)',
                        content: 'Use assert statements to confirm assumptions and catch mistakes early in development.',
                        example: 'speed = 220\nassert speed <= 220, "Over speed limit"\nprint("Ready to race")\n\n💥 Output:\nReady to race',
                        tips: ['Assertions help you spot issues before they reach the track.', 'Driver tip: Disable asserts in production for maximum performance.']
                    },
                    {
                        title: 'Logging (black box recorder)',
                        content: 'Logging records events with different severity levels, helping you analyze what happened during the run.',
                        example: 'import logging\nlogging.warning("Tire temperature rising")\n\n💥 Output:\nWARNING:root:Tire temperature rising',
                        tips: ['Use different log levels (info, warning, error).', 'Driver tip: Include context in your logs to recreate the scenario quickly.']
                    },
                    {
                        title: 'Rubber duck debugging (explain the lap)',
                        content: 'Explaining the problem out loud often reveals the missing detail, just like walking a teammate through telemetry.',
                        example: '# Talk through each step of the function\nprint("Why does lap_time fail?")\n\n💥 Output:\nWhy does lap_time fail?',
                        tips: ['Talking forces you to slow down and notice gaps.', 'Driver tip: A teammate or even a toy can be your debugging partner.']
                    },
                    {
                        title: 'Version control (race replay)',
                        content: 'Using git lets you track changes, compare laps, and revert when a tweak causes trouble.',
                        example: 'git commit -m "Fix pit stop logic"\n\n💥 Output:\n[Saves your progress]',
                        tips: ['Commit often with meaningful messages.', 'Driver tip: Branch before trying risky changes, just like testing a new aero package.']
                    }
                ]
            }

        };

        const content = theoryContent[level] || theoryContent[1];
        const container = document.getElementById('theory-cards');
        if (!container) {
            return;
        }

        container.innerHTML = '';

        if (!content.cards.length) {
            const message = document.createElement('div');
            message.className = 'theory-card';
            message.innerHTML = `<div class="theory-card-header"><h3>${content.title}</h3></div><div class="theory-card-content"><p>Learning content for this level is coming soon.</p></div>`;
            container.appendChild(message);
            return;
        }

        const firstCard = document.createElement('div');
        firstCard.className = 'theory-card';
        firstCard.innerHTML = this.createTheoryCard(content.cards[0], 0, content.cards.length);
        container.appendChild(firstCard);
        this.setupCardNavigation(firstCard, content, 0, level);
    }

    setupCardNavigation(cardEl, content, index, level) {
        const container = document.getElementById('theory-cards');
        const nextBtn = cardEl.querySelector('.next-card');
        const prevBtn = cardEl.querySelector('.prev-card');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (index >= content.cards.length - 1) {
                    this.showScreen('quiz', { level });
                    return;
                }

                const nextCardEl = document.createElement('div');
                nextCardEl.className = 'theory-card slide-in-right';
                nextCardEl.innerHTML = this.createTheoryCard(content.cards[index + 1], index + 1, content.cards.length);

                container.innerHTML = '';
                container.appendChild(nextCardEl);
                this.setupCardNavigation(nextCardEl, content, index + 1, level);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (index <= 0) {
                    return;
                }

                const prevCardEl = document.createElement('div');
                prevCardEl.className = 'theory-card slide-in-left';
                prevCardEl.innerHTML = this.createTheoryCard(content.cards[index - 1], index - 1, content.cards.length);

                container.innerHTML = '';
                container.appendChild(prevCardEl);
                this.setupCardNavigation(prevCardEl, content, index - 1, level);
            });
        }
    }

    createTheoryCard(card, index, total) {
        const tipsList = card.tips
            ? `<div class="tips"><strong>Tips:</strong><ul>${card.tips.map((tip) => `<li>${tip}</li>`).join('')}</ul></div>`
            : '';

        return `
            <div class="theory-card-header">
                <h3>${card.title}</h3>
                <span class="card-number">${index + 1}/${total}</span>
            </div>
            <div class="theory-card-content">
                <p>${card.content}</p>
                ${card.example ? `<pre><code>${card.example}</code></pre>` : ''}
                ${tipsList}
            </div>
            <div class="theory-card-footer">
                ${index > 0 ? '<button class="btn btn-secondary prev-card">Previous</button>' : ''}
                <button class="btn btn-primary next-card">${index === total - 1 ? 'Ir a preguntas' : 'Siguiente'}</button>
            </div>
        `;
    }

    loadQuizQuestions(level) {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.questions = this.quizData[level] ? [...this.quizData[level]].slice(0, 10) : [];

        if (!this.questions.length) {
            this.completeLevel();
            return;
        }

        const progressBar = document.getElementById('quiz-progress');
        if (progressBar) {
            progressBar.style.width = '0%';
        }

        this.displayQuestion();
    }

    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.completeLevel();
            return;
        }

        const questionData = this.questions[this.currentQuestionIndex];
        const questionNumberEl = document.getElementById('question-number');
        const questionTextEl = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const feedbackText = document.getElementById('feedback-text');
        const nextQuestionBtn = document.getElementById('next-question');

        if (questionNumberEl) {
            questionNumberEl.textContent = `${this.currentQuestionIndex + 1}/${this.questions.length}`;
        }

        if (questionTextEl) {
            questionTextEl.innerHTML = questionData.question;
        }

        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            const optionColors = ['red', 'blue', 'yellow', 'green'];

            questionData.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = `btn option-btn ${optionColors[index % optionColors.length]}`;
                button.innerHTML = `<div class="shape"></div><span>${option}</span>`;
                button.addEventListener('click', () => this.selectAnswer(index, button));
                optionsContainer.appendChild(button);
            });
        }

        if (feedbackText) {
            feedbackText.textContent = '';
        }

        if (nextQuestionBtn) {
            nextQuestionBtn.style.display = 'none';
        }

        this.startTimer(20);

        const progressBar = document.getElementById('quiz-progress');
        if (progressBar) {
            const progress = (this.currentQuestionIndex / this.questions.length) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    startTimer(duration) {
        let timeLeft = duration;
        this.remainingTime = duration;
        this.isTimerPaused = false;
        const timerEl = document.getElementById('timer');
        if (timerEl) {
            timerEl.textContent = String(timeLeft);
            timerEl.style.color = 'var(--light)';
        }

        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            if (this.isTimerPaused) {
                return;
            }

            timeLeft -= 1;
            this.remainingTime = timeLeft;

            if (timerEl) {
                timerEl.textContent = String(Math.max(timeLeft, 0));
                if (timeLeft <= 5) {
                    timerEl.style.color = 'var(--danger)';
                }
            }

            if (timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.selectAnswer(-1);
            }
        }, 1000);

        this.updatePauseButtonState(false, 'Pause Timer', false);
    }

    selectAnswer(selectedIndex) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
        this.isTimerPaused = false;
        this.updatePauseButtonState(false, 'Pause Timer', true);

        const questionData = this.questions[this.currentQuestionIndex];
        if (!questionData) {
            return;
        }

        const options = document.querySelectorAll('#options-container .option-btn');
        const correctIndex = questionData.correct;
        const isTimeout = selectedIndex === -1;
        const isCorrect = !isTimeout && selectedIndex === correctIndex;

        options.forEach((btn, index) => {
            btn.disabled = true;
            if (index === correctIndex) {
                btn.classList.add('correct');
            }
            if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        const feedbackText = document.getElementById('feedback-text');
        if (feedbackText) {
            if (isCorrect) {
                this.score += 100;
                feedbackText.textContent = '¡Correcto! +100 puntos';
                feedbackText.style.color = 'var(--success)';
                const successSound = document.getElementById('success-sound');
                if (successSound) {
                    successSound.play().catch(() => {});
                }
                if (this.engine) {
                    this.engine.createParticles(
                        this.engine.width / 2,
                        this.engine.height / 2,
                        40,
                        '#4CAF50',
                        { speed: 2, size: 3, life: 900 }
                    );
                }
            } else {
                feedbackText.textContent = isTimeout ? '¡Se acabó el tiempo!' : 'Incorrecto';
                feedbackText.style.color = 'var(--danger)';
                const errorSound = document.getElementById('error-sound');
                if (errorSound) {
                    errorSound.play().catch(() => {});
                }
                if (this.engine) {
                    this.engine.createParticles(
                        this.engine.width / 2,
                        this.engine.height / 2,
                        40,
                        '#F44336',
                        { speed: 2, size: 3, life: 900 }
                    );
                }
            }
        }

        const nextQuestionBtn = document.getElementById('next-question');
        if (nextQuestionBtn) {
            nextQuestionBtn.style.display = 'block';
            nextQuestionBtn.onclick = () => {
                this.currentQuestionIndex += 1;
                this.displayQuestion();
            };
        }

        const progressBar = document.getElementById('quiz-progress');
        if (progressBar) {
            const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    calculateScore() {
        return this.score;
    }

    unlockNextLevel() {
        const nextLevel = this.currentLevel + 1;
        if (nextLevel <= this.levels.length && this.levels[nextLevel - 1]) {
            this.levels[nextLevel - 1].unlocked = true;
        }
        this.updateLevelButtons();
    }

    completeLevel() {
        this.unlockNextLevel();
        this.showScreen('level-complete', {
            score: this.score,
            correctAnswers: Math.floor(this.score / 100)
        });
    }

    showLevelComplete(data = {}) {
        const completedLevelEl = document.getElementById('completed-level');
        if (completedLevelEl) {
            completedLevelEl.textContent = String(this.currentLevel);
        }

        const scoreDisplay = document.getElementById('level-score');
        if (scoreDisplay && data.score !== undefined) {
            scoreDisplay.textContent = `Score: ${data.score}`;
        }

        const nextLevelBtn = document.getElementById('next-level-btn');
        const nextLevel = this.currentLevel + 1;

        if (nextLevelBtn) {
            if (nextLevel <= this.levels.length) {
                nextLevelBtn.style.display = 'block';
                nextLevelBtn.textContent = `Play Level ${nextLevel}!`;
                nextLevelBtn.onclick = () => {
                    this.currentLevel = nextLevel;
                    const nextLevelScreen = `level-${nextLevel}-intro`;
                    if (this.screens[nextLevelScreen]) {
                        this.showScreen(nextLevelScreen, { level: nextLevel });
                    } else {
                        this.showScreen('theory', { level: nextLevel });
                    }
                    this.currentQuestionIndex = 0;
                };
            } else {
                nextLevelBtn.style.display = 'block';
                nextLevelBtn.textContent = 'You have completed all levels!';
                nextLevelBtn.onclick = () => {
                    this.currentLevel = 1;
                    this.currentQuestionIndex = 0;
                    this.showScreen('welcome');
                };
            }
        }

        const nextLevelContainer = document.getElementById('next-level-container');
        if (nextLevelContainer) {
            nextLevelContainer.style.display = 'block';
        }

        const completeSound = document.getElementById('complete-sound');
        if (completeSound) {
            completeSound.play().catch(() => {});
        }
    }

    toggleTimerPause() {
        if (!this.pauseButton) {
            return;
        }

        if (!this.timerInterval && !this.isTimerPaused) {
            return;
        }

        if (this.isTimerPaused) {
            this.resumeTimer();
        } else {
            this.pauseTimer();
        }
    }

    pauseTimer() {
        if (!this.pauseButton) {
            return;
        }

        clearInterval(this.timerInterval);
        this.timerInterval = null;
        this.isTimerPaused = true;
        this.updatePauseButtonState(false, 'Resume Timer', false);
    }

    resumeTimer() {
        if (!this.pauseButton) {
            return;
        }

        this.isTimerPaused = false;
        this.updatePauseButtonState(false, 'Pause Timer', false);
        this.startTimer(this.remainingTime);
    }

    updatePauseButtonState(disabled, label, forceDisable = false) {
        if (!this.pauseButton) {
            return;
        }

        this.pauseButton.innerHTML = `${label.startsWith('Resume') ? '<i class="fas fa-play"></i>' : '<i class="fas fa-pause"></i>'} ${label}`;
        this.pauseButton.disabled = forceDisable ? true : disabled;
    }

    updateSemaphore(phase) {
        if (!this.semaphoreLights.length) {
            return;
        }

        const phaseToColor = {
            theory: 'red',
            quiz: 'orange',
            challenge: 'green',
            complete: 'green',
            map: 'blue'
        };

        const activeColor = phaseToColor[phase] || 'red';
        this.semaphoreLights.forEach((light) => {
            light.classList.remove('active');
            if (light.classList.contains(activeColor)) {
                light.classList.add('active');
            }
        });
    }

    renderLevelMap() {
        if (!this.levelMapEl) {
            return;
        }

        this.levelMapEl.innerHTML = '';

        const track = document.createElement('div');
        track.className = 'level-track';

        this.levels.forEach((level, index) => {
            const node = document.createElement('button');
            const isLocked = !level.unlocked;
            const isActive = this.currentLevel === level.id;
            const isCompleted = level.unlocked && level.id < this.currentLevel;

            node.type = 'button';
            node.className = `level-node${isLocked ? ' locked' : ''}${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`;
            node.setAttribute('data-level', level.id);
            node.setAttribute('aria-label', `Level ${level.id}: ${level.name}${isLocked ? ' locked' : ' unlocked'}`);

            node.innerHTML = `
                <span class="node-label"><span class="indicator"></span>Track ${level.id}</span>
                <span class="node-title">${level.name}</span>
                <span class="node-status"><span>${isLocked ? 'Locked' : 'Tap to enter'}</span></span>
            `;

            if (isLocked) {
                node.disabled = true;
            } else {
                node.addEventListener('click', () => {
                    this.startLevel(level.id, { skipMap: true });
                });
            }

            track.appendChild(node);
        });

        this.levelMapEl.appendChild(track);
    }

    highlightActiveNode() {
        if (!this.levelMapEl) {
            return;
        }

        this.levelMapEl.querySelectorAll('.level-node').forEach((node) => {
            node.classList.remove('active');
            const levelId = Number(node.getAttribute('data-level'));
            if (levelId === this.currentLevel) {
                node.classList.add('active');
            }
        });
    }
}

window.GameManager = GameManager;