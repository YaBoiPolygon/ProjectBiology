(function () {
    'use strict';

    var STORAGE_KEY = 'ib_bio_reviewed_topics_v1';

    var TOPICS = [
        { id: 'cell_biology', code: 'Topic 1', name: 'Cell Biology', path: 'Core_Topics/Cell_Biology/index.html' },
        { id: 'molecular_biology', code: 'Topic 2', name: 'Molecular Biology', path: 'Core_Topics/Molecular_Biology/index.html' },
        { id: 'genetics', code: 'Topic 3', name: 'Genetics', path: 'Core_Topics/Genetics/index.html' },
        { id: 'ecology', code: 'Topic 4', name: 'Ecology', path: 'Core_Topics/Ecology/index.html' },
        { id: 'evolution', code: 'Topic 5', name: 'Evolution & Biodiversity', path: 'Core_Topics/Evolution_and_Biodiversity/index.html' },
        { id: 'human_physiology', code: 'Topic 6', name: 'Human Physiology', path: 'Core_Topics/Human_Physiology/index.html' }
    ];

    var QUESTION_BANK = {
        cell_biology: [
            {
                prompt: 'Which cellular structure is present in BOTH prokaryotic and eukaryotic cells?',
                options: ['Mitochondrion', 'Ribosome', 'Nuclear envelope', 'Golgi apparatus'],
                answer: 1,
                explanation: 'Both prokaryotes (70S) and eukaryotes (80S cytoplasmic) contain ribosomes for translation. Membrane-bound organelles are restricted to eukaryotes.'
            },
            {
                prompt: 'Which statement is one of the core tenets of Cell Theory?',
                options: [
                    'All cells contain a membrane-bound nucleus',
                    'Cells can arise spontaneously from non-living matter',
                    'All cells arise from pre-existing cells',
                    'Multicellular organisms always have larger cells than unicellular ones'
                ],
                answer: 2,
                explanation: 'Cell Theory states that all living things are composed of cells, the cell is the smallest unit of life, and all cells come from pre-existing cells.'
            },
            {
                prompt: 'What is the primary function of the Golgi apparatus in a eukaryotic cell?',
                options: [
                    'Synthesizing ATP via oxidative phosphorylation',
                    'Modifying, sorting, and packaging proteins into vesicles',
                    'Transcribing ribosomal RNA inside the nucleolus',
                    'Maintaining turgor pressure in animal cells'
                ],
                answer: 1,
                explanation: 'Proteins synthesized on the rough ER travel to the Golgi apparatus, where they are processed and packaged into vesicles for secretion or organelle delivery.'
            }
        ],
        molecular_biology: [
            {
                prompt: 'In a double-stranded DNA sample where 22% of the bases are guanine (G), what percentage of the bases are adenine (A)?',
                options: ['22%', '28%', '44%', '56%'],
                answer: 1,
                explanation: 'By Chargaff’s base-pairing rules, G = C = 22% (44% total). The remaining 56% is split equally between A and T, giving 28% adenine.'
            },
            {
                prompt: 'Which process synthesizes a complementary mRNA molecule from a DNA template strand?',
                options: ['Translation', 'DNA replication', 'Transcription', 'Hydrolysis'],
                answer: 2,
                explanation: 'RNA polymerase carries out transcription by reading the antisense DNA template strand and assembling complementary RNA nucleotides (with U pairing with A).'
            },
            {
                prompt: 'Which type of bond holds complementary nitrogenous bases together across opposite DNA strands?',
                options: ['Hydrogen bonds', 'Peptide bonds', 'Phosphodiester covalent bonds', 'Ionic bonds'],
                answer: 0,
                explanation: 'Hydrogen bonds link A=T (two bonds) and G≡C (three bonds), allowing strands to separate during replication and transcription while covalent bonds stabilize the backbone.'
            }
        ],
        genetics: [
            {
                prompt: 'In a monohybrid cross between two heterozygotes (Aa × Aa) showing complete dominance, what is the expected phenotypic ratio?',
                options: ['1 : 1', '1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1'],
                answer: 2,
                explanation: 'Genotypes occur in a 1 AA : 2 Aa : 1 aa ratio. Because AA and Aa share the dominant phenotype, the phenotypic ratio is 3 dominant : 1 recessive.'
            },
            {
                prompt: 'During which stage of meiosis does crossing over occur between non-sister chromatids?',
                options: ['Metaphase II', 'Prophase I', 'Anaphase I', 'Telophase II'],
                answer: 1,
                explanation: 'Homologous chromosomes synapse during Prophase I, forming bivalents where chiasmata allow crossing over and exchange of genetic material.'
            },
            {
                prompt: 'If a diploid organism has 2n = 46 chromosomes in its somatic cells, how many chromosomes are in each normal gamete?',
                options: ['12', '23', '46', '92'],
                answer: 1,
                explanation: 'Meiosis halves the chromosome number from diploid (2n = 46) to haploid (n = 23) so fertilization restores the diploid number.'
            }
        ],
        ecology: [
            {
                prompt: 'Approximately what percentage of energy is typically transferred from one trophic level to the next?',
                options: ['1%', '10%', '50%', '90%'],
                answer: 1,
                explanation: 'Around 10% of energy passes to the next trophic level; roughly 90% is lost as heat via respiration, incomplete consumption, or indigestible waste.'
            },
            {
                prompt: 'Which process removes carbon dioxide from the atmosphere and fixes it into organic molecules?',
                options: ['Cell respiration', 'Combustion', 'Photosynthesis', 'Methanogenesis'],
                answer: 2,
                explanation: 'Autotrophs (producers) absorb atmospheric or dissolved CO₂ and convert it into carbohydrates during photosynthesis.'
            },
            {
                prompt: 'Why are terrestrial food chains rarely longer than four or five trophic levels?',
                options: [
                    'Producers cannot photosynthesize quickly enough for decomposers',
                    'Energy is progressively lost as heat at every trophic transfer',
                    'Carbon cannot be recycled above tertiary consumers',
                    'Top predators always lack digestive enzymes'
                ],
                answer: 1,
                explanation: 'Because ~90% of energy is lost at each step, available chemical energy diminishes rapidly, limiting the biomass and number of higher trophic levels.'
            }
        ],
        evolution: [
            {
                prompt: 'In cladistics, what defines a true clade?',
                options: [
                    'Any group of species that share similar habitats',
                    'An ancestral species and all of its descendants',
                    'Species with analogous structures from convergent evolution',
                    'All living organisms excluding extinct fossils'
                ],
                answer: 1,
                explanation: 'A clade is a monophyletic group comprising a common ancestor and every descendant branch arising from it.'
            },
            {
                prompt: 'What is the ultimate source of brand-new alleles in a population?',
                options: ['Natural selection', 'Random mutation', 'Mitosis', 'Selective breeding'],
                answer: 1,
                explanation: 'Mutations alter DNA sequences to generate new alleles; meiosis and sexual reproduction reshuffle existing alleles, and natural selection acts on the resulting variation.'
            },
            {
                prompt: 'Pentadactyl limbs across humans, whales, and bats are an example of:',
                options: [
                    'Analogous structures from convergent evolution',
                    'Vestigial organs with no ancestral origin',
                    'Homologous structures indicating divergent evolution from a common ancestor',
                    'Artificial selection in marine ecosystems'
                ],
                answer: 2,
                explanation: 'Shared underlying bone architecture adapted to different functions (grasping, swimming, flying) demonstrates adaptive radiation from a common tetrapod ancestor.'
            }
        ],
        human_physiology: [
            {
                prompt: 'Which major blood vessel carries oxygenated blood from the left ventricle to the body?',
                options: ['Pulmonary artery', 'Vena cava', 'Pulmonary vein', 'Aorta'],
                answer: 3,
                explanation: 'The left ventricle pumps high-pressure oxygenated blood through the aortic semilunar valve into the aorta for systemic circulation.'
            },
            {
                prompt: 'Why is the muscular wall of the left ventricle much thicker than that of the right ventricle?',
                options: [
                    'It holds a larger volume of blood per beat',
                    'It pumps blood against higher resistance throughout the entire body',
                    'It receives deoxygenated blood directly from the vena cava',
                    'It prevents backflow into the pulmonary vein'
                ],
                answer: 1,
                explanation: 'Both ventricles pump equal stroke volumes per beat, but the left ventricle must generate high pressure to drive blood through systemic capillaries.'
            },
            {
                prompt: 'Which enzyme, secreted by the pancreas into the small intestine, hydrolyzes starch into maltose?',
                options: ['Pepsin', 'Amylase', 'Lipase', 'Trypsin'],
                answer: 1,
                explanation: 'Pancreatic amylase breaks alpha-1,4 glycosidic bonds in starch to produce maltose; pepsin and trypsin digest proteins, while lipase hydrolyzes triglycerides.'
            }
        ]
    };

    function getReviewedMap() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return {};
            var parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (err) {
            return {};
        }
    }

    function saveReviewedMap(map) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
        } catch (err) {
            // Storage may be unavailable in restricted contexts; ignore gracefully.
        }
    }

    function countReviewed(map) {
        return TOPICS.reduce(function (total, topic) {
            return total + (map[topic.id] ? 1 : 0);
        }, 0);
    }

    function initMobileDrawer() {
        var toggle = document.querySelector('.nav-toggle');
        var drawer = document.querySelector('.mobile-drawer');
        var backdrop = document.querySelector('.mobile-drawer-backdrop');
        var closeBtn = document.querySelector('.drawer-close');

        if (!toggle || !drawer || !backdrop) return;

        function setDrawer(open) {
            drawer.classList.toggle('is-open', open);
            backdrop.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
            document.body.style.overflow = open ? 'hidden' : '';
        }

        toggle.addEventListener('click', function () {
            setDrawer(!drawer.classList.contains('is-open'));
        });

        backdrop.addEventListener('click', function () {
            setDrawer(false);
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                setDrawer(false);
            });
        }

        drawer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setDrawer(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
                setDrawer(false);
            }
        });
    }

    function renderHubProgress() {
        var countEl = document.getElementById('progress-count');
        var fillEl = document.getElementById('progress-fill');
        var pills = document.querySelectorAll('[data-review-pill]');
        if (!countEl && !pills.length) return;

        var map = getReviewedMap();
        var done = countReviewed(map);
        var pct = Math.round((done / TOPICS.length) * 100);

        if (countEl) {
            countEl.textContent = done + '/' + TOPICS.length + ' Topics Reviewed';
        }
        if (fillEl) {
            fillEl.style.width = pct + '%';
        }

        pills.forEach(function (pill) {
            var id = pill.getAttribute('data-review-pill');
            var reviewed = Boolean(map[id]);
            pill.classList.toggle('is-reviewed', reviewed);
            pill.textContent = reviewed ? '✓ Reviewed' : 'Not Reviewed';
        });
    }

    function initTopicReviewButton() {
        var btn = document.querySelector('.js-review-toggle');
        var topicId = document.body.getAttribute('data-topic-id');
        if (!btn || !topicId) return;

        function syncButton() {
            var map = getReviewedMap();
            var reviewed = Boolean(map[topicId]);
            btn.classList.toggle('is-reviewed', reviewed);
            btn.setAttribute('aria-pressed', reviewed ? 'true' : 'false');
            btn.textContent = reviewed ? '✓ Topic Reviewed (Click to Undo)' : 'Mark Topic Reviewed';
        }

        btn.addEventListener('click', function () {
            var map = getReviewedMap();
            map[topicId] = !map[topicId];
            saveReviewedMap(map);
            syncButton();
        });

        syncButton();
    }

    function initHubTabsAndSearch() {
        var tabButtons = document.querySelectorAll('[data-hub-tab]');
        var panels = document.querySelectorAll('[data-hub-panel]');
        var searchInput = document.getElementById('topic-search');
        var clearBtn = document.getElementById('search-clear');
        var statusEl = document.getElementById('search-status');
        var emptyEl = document.getElementById('empty-search');
        var resetSearchBtn = document.getElementById('reset-search-btn');
        var cards = document.querySelectorAll('.topic-card[data-topic-id]');

        if (tabButtons.length && panels.length) {
            tabButtons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var target = btn.getAttribute('data-hub-tab');
                    tabButtons.forEach(function (b) {
                        var active = b.getAttribute('data-hub-tab') === target;
                        b.classList.toggle('is-active', active);
                        b.setAttribute('aria-selected', active ? 'true' : 'false');
                    });
                    panels.forEach(function (panel) {
                        var show = panel.getAttribute('data-hub-panel') === target;
                        panel.hidden = !show;
                    });
                });
            });
        }

        if (!searchInput || !cards.length) return;

        function applyFilter() {
            var query = searchInput.value.trim().toLowerCase();
            var visible = 0;

            cards.forEach(function (card) {
                var text = (card.textContent + ' ' + (card.getAttribute('data-keywords') || '')).toLowerCase();
                var match = !query || text.indexOf(query) !== -1;
                card.hidden = !match;
                if (match) visible += 1;
            });

            if (clearBtn) {
                clearBtn.hidden = query.length === 0;
            }
            if (statusEl) {
                statusEl.textContent = query
                    ? 'Showing ' + visible + ' of ' + cards.length + ' topics for "' + searchInput.value.trim() + '"'
                    : 'Showing all ' + cards.length + ' IB Biology Core Topics';
            }
            if (emptyEl) {
                emptyEl.hidden = visible > 0;
            }
        }

        searchInput.addEventListener('input', applyFilter);

        if (clearBtn) {
            clearBtn.addEventListener('click', function () {
                searchInput.value = '';
                applyFilter();
                searchInput.focus();
            });
        }

        if (resetSearchBtn) {
            resetSearchBtn.addEventListener('click', function () {
                searchInput.value = '';
                applyFilter();
                searchInput.focus();
            });
        }

        applyFilter();
    }

    function renderQuiz(container, questions, options) {
        if (!container || !questions.length) return;

        var state = {
            answered: {},
            correctCount: 0
        };

        var letters = ['A', 'B', 'C', 'D'];
        var showTopicBadge = Boolean(options && options.showTopicBadge);
        var title = (options && options.title) || 'Self-Check Quiz';
        var subtitle = (options && options.subtitle) || 'Test your understanding with immediate IB-style feedback.';

        function updateScoreDisplay() {
            var badge = container.querySelector('.js-quiz-score');
            if (!badge) return;
            var totalAnswered = Object.keys(state.answered).length;
            badge.textContent = 'Score: ' + state.correctCount + ' / ' + questions.length +
                (totalAnswered === questions.length ? ' (Complete)' : '');
        }

        container.innerHTML = '';

        var header = document.createElement('div');
        header.className = 'quiz-header';

        var headingWrap = document.createElement('div');
        var h2 = document.createElement('h2');
        h2.textContent = title;
        var p = document.createElement('p');
        p.textContent = subtitle;
        p.style.marginBottom = '0';
        headingWrap.appendChild(h2);
        headingWrap.appendChild(p);

        var scoreBadge = document.createElement('span');
        scoreBadge.className = 'quiz-score-badge js-quiz-score';
        scoreBadge.textContent = 'Score: 0 / ' + questions.length;

        header.appendChild(headingWrap);
        header.appendChild(scoreBadge);
        container.appendChild(header);

        var list = document.createElement('div');
        list.className = 'quiz-list';

        questions.forEach(function (q, qIndex) {
            var card = document.createElement('div');
            card.className = 'quiz-question-card';

            var meta = document.createElement('div');
            meta.className = 'quiz-q-meta';
            meta.textContent = showTopicBadge && q.topicLabel
                ? q.topicLabel + ' • Question ' + (qIndex + 1) + ' of ' + questions.length
                : 'Question ' + (qIndex + 1) + ' of ' + questions.length;
            card.appendChild(meta);

            var prompt = document.createElement('div');
            prompt.className = 'quiz-q-prompt';
            prompt.textContent = q.prompt;
            card.appendChild(prompt);

            var optsWrap = document.createElement('div');
            optsWrap.className = 'quiz-options';

            var feedback = document.createElement('div');
            feedback.className = 'quiz-feedback';

            q.options.forEach(function (optText, optIndex) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'quiz-option';

                var keySpan = document.createElement('span');
                keySpan.className = 'quiz-option-key';
                keySpan.textContent = letters[optIndex] + '.';

                var textSpan = document.createElement('span');
                textSpan.textContent = optText;

                btn.appendChild(keySpan);
                btn.appendChild(textSpan);

                btn.addEventListener('click', function () {
                    if (Object.prototype.hasOwnProperty.call(state.answered, qIndex)) return;
                    state.answered[qIndex] = optIndex;

                    var isCorrect = optIndex === q.answer;
                    if (isCorrect) state.correctCount += 1;

                    var allBtns = optsWrap.querySelectorAll('.quiz-option');
                    allBtns.forEach(function (optionBtn, idx) {
                        optionBtn.disabled = true;
                        if (idx === q.answer) {
                            optionBtn.classList.add('is-correct');
                        } else if (idx === optIndex && !isCorrect) {
                            optionBtn.classList.add('is-wrong');
                        }
                    });

                    feedback.classList.add('is-visible', isCorrect ? 'is-correct' : 'is-wrong');
                    feedback.textContent = (isCorrect ? 'Correct! ' : 'Not quite. ') + q.explanation;
                    updateScoreDisplay();
                });

                optsWrap.appendChild(btn);
            });

            card.appendChild(optsWrap);
            card.appendChild(feedback);
            list.appendChild(card);
        });

        container.appendChild(list);

        var actions = document.createElement('div');
        actions.className = 'quiz-actions';

        var resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'btn';
        resetBtn.textContent = 'Reset Quiz';
        resetBtn.addEventListener('click', function () {
            renderQuiz(container, questions, options);
        });
        actions.appendChild(resetBtn);

        if (options && typeof options.onShuffle === 'function') {
            var shuffleBtn = document.createElement('button');
            shuffleBtn.type = 'button';
            shuffleBtn.className = 'btn btn-primary';
            shuffleBtn.textContent = 'New 6-Question Recall Set';
            shuffleBtn.addEventListener('click', options.onShuffle);
            actions.appendChild(shuffleBtn);
        }

        container.appendChild(actions);
    }

    function initTopicQuiz() {
        var root = document.getElementById('topic-quiz-root');
        var topicId = document.body.getAttribute('data-topic-id');
        if (!root || !topicId || !QUESTION_BANK[topicId]) return;

        renderQuiz(root, QUESTION_BANK[topicId], {
            title: '3-Question Self-Check Quiz',
            subtitle: 'Check your mastery of key IB Biology concepts in this topic.'
        });
    }

    function buildRecallSet(useRandom) {
        return TOPICS.map(function (topic, index) {
            var pool = QUESTION_BANK[topic.id] || [];
            var chosenIdx = useRandom ? Math.floor(Math.random() * pool.length) : (index % pool.length);
            var item = pool[chosenIdx];
            return {
                topicLabel: topic.code + ': ' + topic.name,
                prompt: item.prompt,
                options: item.options,
                answer: item.answer,
                explanation: item.explanation
            };
        });
    }

    function initHubRecallQuiz() {
        var root = document.getElementById('recall-quiz-root');
        if (!root) return;

        function mount(random) {
            renderQuiz(root, buildRecallSet(random), {
                showTopicBadge: true,
                title: 'IB Exam Recall Quiz (All 6 Core Topics)',
                subtitle: 'One rapid-fire question from each IB Biology Core Topic. Generate a fresh set anytime.',
                onShuffle: function () {
                    mount(true);
                }
            });
        }

        mount(false);
    }

    document.addEventListener('DOMContentLoaded', function () {
        initMobileDrawer();
        renderHubProgress();
        initTopicReviewButton();
        initHubTabsAndSearch();
        initTopicQuiz();
        initHubRecallQuiz();
    });
})();
