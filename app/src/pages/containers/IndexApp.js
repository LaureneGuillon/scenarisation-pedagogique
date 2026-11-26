import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Container, Card, Form, Button, Dropdown } from "react-bootstrap";
import PropTypes from "prop-types";
import html2pdf from "html2pdf.js";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

const categories = [
  { value: "Routine", color: "routine", icon: "bi-arrow-repeat" },
  { value: "Savoir", color: "savoir", icon: "bi-book" },
  { value: "Pause", color: "pause", icon: "bi-cup-hot" },
  { value: "Activité", color: "activite", icon: "bi-people" },
  { value: "Évaluation", color: "evaluation", icon: "bi-clipboard-check" },
];

const taxonomyLevels = [
  {
    level: "Connaître",
    color: "taxonomy-remember",
    verbs: [
      "Assigner", "Associer", "Caractériser", "Cataloguer", "Citer",
      "Collecter", "Décrire", "Définir", "Délimiter", "Désigner",
      "Déterminer", "Enregistrer", "Énumérer", "Établir", "Étiqueter",
      "Examiner", "Expérimenter", "Identifier", "Indiquer", "Inventorier",
      "Lister", "Mémoriser", "Montrer", "Localiser", "Nommer",
      "Ordonner", "Rappeler", "Réciter", "Répéter", "Reconnaître",
      "Reproduire", "Sélectionner", "Situer",
    ],
  },
  {
    level: "Comprendre",
    color: "taxonomy-understand",
    verbs: [
      "Associer", "Classer", "Comparer", "Compléter", "Conclure",
      "Contextualiser", "Convertir", "Décrire", "Démontrer", "Déterminer",
      "Différencier", "Dire dans ses mots", "Discuter", "Distinguer",
      "Estimer", "Établir", "Expliquer", "Exprimer", "Extrapoler",
      "Faire une analogie", "Généraliser", "Identifier",
      "Illustrer (à l’aide d’exemples)", "Inférer", "Interpréter",
      "Localiser", "Ordonner", "Paraphraser", "Préciser", "Prédire",
      "Préparer", "Rapporter", "Réarranger", "Redéfinir", "Réécrire",
      "Reformuler", "Regrouper", "Réorganiser", "Représenter",
      "Résumer", "Sélectionner", "Schématiser", "Situer", "Traduire",
    ],
  },
  {
    level: "Appliquer",
    color: "taxonomy-apply",
    verbs: [
      "Acter", "Adapter", "Administrer", "Appliquer", "Assembler",
      "Calculer", "Choisir", "Classer", "Classifier", "Compléter",
      "Construire", "Contrôler", "Découvrir", "Démontrer", "Dessiner",
      "Déterminer", "Développer", "Employer", "Établir", "Exécuter",
      "Expérimenter", "Formuler", "Fournir", "Généraliser", "Gérer",
      "Illustrer", "Implanter", "Informer", "Interpréter", "Jouer",
      "Manipuler", "Mesurer", "Mettre en pratique", "Modifier", "Montrer",
      "Opérer", "Organiser", "Participer", "Planifier", "Pratiquer",
      "Préparer", "Produire", "Rédiger", "Relier", "Résoudre",
      "Restructurer", "Schématiser", "Simuler", "Traiter", "Transférer",
      "Trouver", "Utiliser",
    ],
  },
  {
    level: "Analyser",
    color: "taxonomy-analyze",
    verbs: [
      "Analyser", "Arranger", "Attribuer", "Catégoriser", "Choisir",
      "Classer", "Cibler", "Comparer", "Contraster", "Corréler",
      "Critiquer", "Décomposer", "Découper", "Déduire", "Délimiter",
      "Détecter", "Différencier", "Discriminer", "Disséquer", "Distinguer",
      "Diviser", "Examiner", "Expérimenter", "Expliquer", "Faire corréler",
      "Faire ressortir", "Générer", "Identifier", "Inférer", "Interpréter",
      "Limiter", "Mettre en priorité", "Mettre en relation", "Modéliser",
      "Morceler", "Nuancer", "Organiser", "Opposer", "Questionner",
      "Rechercher", "Relier", "Séparer", "Subdiviser", "Tester",
    ],
  },
  {
    level: "Évaluer",
    color: "taxonomy-evaluate",
    verbs: [
      "Apprécier", "Appuyer", "Argumenter", "Attaquer", "Choisir",
      "Classer", "Comparer", "Conclure", "Considérer", "Contraster",
      "Contrôler", "Convaincre", "Critiquer", "Décider", "Déduire",
      "Défendre", "Déterminer", "Estimer", "Évaluer", "Expliquer",
      "Juger", "Justifier", "Mesurer", "Noter", "Persuader",
      "Prédire", "Produire", "Recadrer", "Recommander", "Résumer",
      "Sélectionner", "Soupeser", "Soutenir", "Standardiser", "Tester",
      "Valider", "Vérifier",
    ],
  },
  {
    level: "Créer",
    color: "taxonomy-create",
    verbs: [
      "Adapter", "Agencer", "Anticiper", "Arranger", "Assembler",
      "Classer", "Collecter", "Combiner", "Commenter", "Composer",
      "Concevoir", "Constituer", "Construire", "Créer", "Déduire",
      "Dériver", "Développer", "Discuter", "Écrire", "Élaborer",
      "Exposer", "Formuler", "Généraliser", "Générer", "Imaginer",
      "Incorporer", "Innover", "Intégrer", "Inventer", "Mettre en place",
      "Modifier", "Organiser", "Planifier", "Préparer", "Produire",
      "Projeter", "Proposer", "Raconter", "Relater", "Rédiger",
      "Réorganiser", "Schématiser", "Structurer", "Substituer",
      "Synthétiser", "Transmettre",
    ],
  },
];

// A verb listed at several levels keeps its first level.
const objectiveVerbs = [];
const objectiveLevelByVerb = {};

taxonomyLevels.forEach(({ level, verbs }) =>
  verbs.forEach((verb) => {
    if (!(verb in objectiveLevelByVerb)) {
      objectiveLevelByVerb[verb] = level;
      objectiveVerbs.push({ verb, level });
    }
  })
);

const taxonomyColors = Object.fromEntries(
  taxonomyLevels.map(({ level, color }) => [level, color])
);

const taxonomyNumbers = Object.fromEntries(
  taxonomyLevels.map(({ level }, index) => [level, index + 1])
);

const createId = () => `${Date.now()}-${Math.random()}`;

const createObjective = () => ({
  id: createId(),
  verb: "",
  text: "",
  taxonomyOverride: "",
});

const getValidatedObjectives = (objectives) =>
  objectives.filter(
    ({ verb, text }) => verb.trim() && text.trim()
  );

const formatObjective = ({ verb, text }) =>
  `${verb} ${text.trim()}`;

const createSequence = (category) => ({
  id: createId(),
  date: "",
  startTime: "",
  endTime: "",
  category,
  objectives: [createObjective()],
  content: "",
  learnerActions: "",
  trainerActions: "",
  resources: "",
  expectedWork: "",
});

const getCategory = (categoryValue) =>
  categories.find(({ value }) => value === categoryValue) ||
  categories.find(({ value }) => value === "Activité");

const autoResize = ({ target }) => {
  target.style.height = "auto";
  target.style.height = `${target.scrollHeight}px`;
};

const calculateDuration = (start, end) => {
  if (!start || !end) return "";

  const [startHours, startMinutes] = start.split(":").map(Number);
  const [endHours, endMinutes] = end.split(":").map(Number);
  const startTotal = startHours * 60 + startMinutes;
  let endTotal = endHours * 60 + endMinutes;

  if (Number.isNaN(startTotal) || Number.isNaN(endTotal)) return "";
  if (endTotal < startTotal) endTotal += 24 * 60;

  const duration = endTotal - startTotal;

  if (duration < 60) return `${duration} min`;

  return `${Math.floor(duration / 60)} h ${String(duration % 60).padStart(2, "0")}`;
};

function PrintableText({ value, className = "" }) {
  return (
    <p className={`printable-text ${className}`}>
      {value?.trim() || "—"}
    </p>
  );
}

PrintableText.propTypes = {
  value: PropTypes.string,
  className: PropTypes.string,
};

PrintableText.defaultProps = {
  value: "",
  className: "",
};

/* The menu is portaled to document.body so the horizontally
   scrolling .sequence-line cannot clip it. */

function ObjectiveVerbPicker({ value, onChange, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [position, setPosition] = useState({ top: 0, left: 0, width: 260 });

  const wrapperRef = useRef(null);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const query = searchTerm.trim().toLocaleLowerCase("fr");

  const filteredVerbs = objectiveVerbs.filter(({ verb }) =>
    verb.toLocaleLowerCase("fr").includes(query)
  );

  // Check whether the search term exactly matches an existing verb
  const exactMatch = objectiveVerbs.some(
    ({ verb }) =>
      verb.toLocaleLowerCase("fr") === query
  );

  const updateMenuPosition = useCallback(() => {
    const toggle = toggleRef.current;
    const menu = menuRef.current;

    if (!toggle) return;

    const rect = toggle.getBoundingClientRect();
    const padding = 8;
    const width = Math.min(260, window.innerWidth - padding * 2);

    const left = Math.min(
      Math.max(padding, rect.left),
      window.innerWidth - width - padding
    );

    let top = rect.bottom + 4;

    if (menu) {
      const menuHeight = menu.offsetHeight;
      const spaceBelow = window.innerHeight - rect.bottom;

      if (menuHeight > spaceBelow - padding && rect.top > spaceBelow) {
        top = rect.top - menuHeight - 4;
      }

      top = Math.max(
        padding,
        Math.min(top, window.innerHeight - menuHeight - padding)
      );
    }

    setPosition({ top, left, width });
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setSearchTerm("");
  }, []);

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu();
    } else {
      setSearchTerm("");
      setIsOpen(true);
    }
  };

  const chooseVerb = (verb) => {
    onChange(verb);
    closeMenu();
    toggleRef.current?.focus();
  };

  // Allow selecting a custom verb
  const chooseCustomVerb = () => {
    const customVerb = searchTerm.trim();

    if (!customVerb) return;

    chooseVerb(customVerb);
  };

  useLayoutEffect(() => {
    if (isOpen) updateMenuPosition();
  }, [isOpen, searchTerm, updateMenuPosition]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const frame = window.requestAnimationFrame(() =>
      searchRef.current?.focus()
    );

    const handlePointerDown = ({ target }) => {
      if (
        !wrapperRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu, updateMenuPosition]);

  const menu = isOpen
    ? createPortal(
        <div
          ref={menuRef}
          className="objective-verb-menu"
          role="listbox"
          aria-label={label}
          style={{
            top: position.top,
            left: position.left,
            width: position.width,
            visibility: position.top === 0 ? "hidden" : "visible",
          }}
        >
          <div className="objective-verb-search">
            <Form.Control
              ref={searchRef}
              type="search"
              placeholder="Rechercher ou saisir un verbe..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Rechercher ou saisir un verbe"
              onKeyDown={(event) => {
                if (event.key === "Enter" && searchTerm.trim()) {
                  event.preventDefault();

                  const matchingVerb = objectiveVerbs.find(
                    ({ verb }) =>
                      verb.toLocaleLowerCase("fr") === query
                  );

                  chooseVerb(matchingVerb?.verb || searchTerm.trim());
                }
              }}
            />
          </div>

          {/* Custom verb option */}
          {query && !exactMatch && (
            <button
              type="button"
              role="option"
              aria-selected={false}
              className="dropdown-item objective-verb-custom"
              onClick={chooseCustomVerb}
            >
              <i className="bi bi-plus-lg me-2" aria-hidden="true" />
              Utiliser « {searchTerm.trim()} »
            </button>
          )}

          {/* Predefined verbs */}
          {filteredVerbs.map(({ verb, level }) => (
            <button
              key={verb}
              type="button"
              role="option"
              aria-selected={value === verb}
              className={`dropdown-item ${
                value === verb ? "active" : ""
              }`}
              onClick={() => chooseVerb(verb)}
            >
              {verb}
              <span className="visually-hidden"> — {level}</span>
            </button>
          ))}

          {/* Empty state */}
          {!query && filteredVerbs.length === 0 && (
            <div className="objective-verb-empty">
              Aucune valeur trouvée
            </div>
          )}
        </div>,
        document.body
      )
    : null;

  return (
    <div ref={wrapperRef} className="objective-verb-dropdown">
      <Button
        ref={toggleRef}
        type="button"
        variant="light"
        className="objective-verb-toggle"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        <span className="text-truncate">
          {value || "Verbe d'action..."}
        </span>

        <i
          className={`bi ${
            isOpen ? "bi-chevron-up" : "bi-chevron-down"
          }`}
          aria-hidden="true"
        />
      </Button>

      {menu}
    </div>
  );
}

ObjectiveVerbPicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
};

const objectivePropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  verb: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
});

function ObjectiveTaxonomyPicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    width: 190,
  });

  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  const updatePosition = useCallback(() => {
    const toggle = toggleRef.current;
    if (!toggle) return;

    const rect = toggle.getBoundingClientRect();
    const padding = 8;
    const width = Math.min(190, window.innerWidth - padding * 2);

    const left = Math.min(
      Math.max(padding, rect.left),
      window.innerWidth - width - padding
    );

    const menuHeight = menuRef.current?.offsetHeight || 240;
    const spaceBelow = window.innerHeight - rect.bottom;

    let top = rect.bottom + 4;

    if (menuHeight > spaceBelow - padding) {
      top = rect.top - menuHeight - 4;
    }

    top = Math.max(
      padding,
      Math.min(top, window.innerHeight - menuHeight - padding)
    );

    setPosition({ top, left, width });
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useLayoutEffect(() => {
    if (isOpen) updatePosition();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = ({ target }) => {
      if (
        !toggleRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu, updatePosition]);

  const selectedLevel = value || "";

  const menu = isOpen
    ? createPortal(
        <div
          ref={menuRef}
          className="objective-taxonomy-menu"
          role="listbox"
          aria-label="Niveau taxonomique"
          style={{
            top: position.top,
            left: position.left,
            width: position.width,
            visibility: position.top === 0 ? "hidden" : "visible",
          }}
        >
          {taxonomyLevels.map(({ level, color }) => (
            <button
              key={level}
              type="button"
              role="option"
              aria-selected={selectedLevel === level}
              className={`dropdown-item ${
                selectedLevel === level ? "active" : ""
              }`}
              onClick={() => {
                onChange(level);
                closeMenu();
                toggleRef.current?.focus();
              }}
            >
              <span className={`taxonomy-badge ${color}`}>
                {taxonomyNumbers[level]}
              </span>
              <span>{level}</span>
            </button>
          ))}
        </div>,
        document.body
      )
    : null;

  return (
    <div className="objective-taxonomy-picker">
      <button
        ref={toggleRef}
        type="button"
        className={`taxonomy-badge ${
          selectedLevel
            ? taxonomyColors[selectedLevel]
            : "taxonomy-empty"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        aria-label={`Niveau taxonomique : ${selectedLevel || "Non défini"}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        title="Modifier le niveau taxonomique"
      >
        {selectedLevel
          ? taxonomyNumbers[selectedLevel]
          : "—"}
      </button>

      {menu}
    </div>
  );
}

ObjectiveTaxonomyPicker.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};

ObjectiveTaxonomyPicker.defaultProps = {
  value: "",
};

function ObjectiveEditor({ objectives, onChange }) {
  const updateObjective = (id, field, value) => {
    onChange(
      objectives.map((objective) =>
        objective.id === id
          ? { ...objective, [field]: value }
          : objective
      )
    );
  };

  const addObjective = (afterId) => {
    const index = objectives.findIndex(
      ({ id }) => id === afterId
    );

    const updated = [...objectives];

    updated.splice(index + 1, 0, createObjective());

    onChange(updated);
  };

  const removeObjective = (id) => {
    onChange(
      objectives.length === 1
        ? [createObjective()]
        : objectives.filter(
            (objective) => objective.id !== id
          )
    );
  };

  return (
    <div className="objective-editor">
      {objectives.map((objective, index) => {
        const level = objective.taxonomyOverride || objectiveLevelByVerb[objective.verb] || "";

        return (
          <div className="objective-row" key={objective.id}>
            <ObjectiveVerbPicker
              value={objective.verb}
              onChange={(verb) =>
                updateObjective(objective.id, "verb", verb)
              }
              label={`Verbe de l'objectif ${index + 1}`}
            />

            <Form.Control
              as="textarea"
              rows={1}
              className="objective-text"
              value={objective.text}
              onChange={(event) =>
                updateObjective(
                  objective.id,
                  "text",
                  event.target.value
                )
              }
              onInput={autoResize}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  addObjective(objective.id);
                }
              }}
              placeholder="Compléter..."
              aria-label={`Description de l'objectif ${index + 1}`}
            />

            <ObjectiveTaxonomyPicker
              value={level}
              onChange={(newLevel) =>
                updateObjective(
                  objective.id,
                  "taxonomyOverride",
                  newLevel
                )
              }
            />

            <Button
              type="button"
              variant="light"
              onClick={() => addObjective(objective.id)}
              title="Ajouter un objectif"
              aria-label="Ajouter un objectif"
            >
              <i className="bi bi-plus-lg" />
            </Button>

            {objectives.length > 1 && (
              <Button
                type="button"
                variant="light"
                className="objective-remove"
                onClick={() => removeObjective(objective.id)}
                title="Supprimer cet objectif"
                aria-label="Supprimer cet objectif"
              >
                <i className="bi bi-x" />
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

ObjectiveEditor.propTypes = {
  objectives: PropTypes.arrayOf(objectivePropType).isRequired,
  onChange: PropTypes.func.isRequired,
};

function SequenceCard({ sequence, index, onChange, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: sequence.id,
  });

  const dateRef = useRef(null);
  const startTimeRef = useRef(null);
  const endTimeRef = useRef(null);

  const dndStyle = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
    
  const update = (field, value) => onChange(sequence.id, field, value);
  const category = getCategory(sequence.category);

  return (
    <div 
      key={sequence.id}
      className="sequence-card-container"
      ref={setNodeRef}
      style={dndStyle}
    >
      <div {...attributes} {...listeners} className="cursor-grab">
        ⋮⋮
      </div>
      <Card 
        className={`sequence-card category-${category.color}`}
      >
        <Card.Body>

          {/* Card header */}
          <div className="sequence-card-header">
            <div className="sequence-top-controls">
              <div className="sequence-bookmark">
                <span>{index + 1}</span>
              </div>

              <Dropdown className="category-picker" align="start">
                <Dropdown.Toggle
                  variant="light"
                  size="sm"
                  className="category-picker-button"
                  title={`Catégorie : ${sequence.category}`}
                  aria-label={`Catégorie : ${sequence.category}`}
                >
                  <i className={`bi ${category.icon}`} />
                  <span>{sequence.category}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {categories.map((item) => (
                    <Dropdown.Item
                      key={item.value}
                      active={sequence.category === item.value}
                      onClick={() => update("category", item.value)}
                    >
                      <i className={`bi ${item.icon} me-2`} />
                      {item.value}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </div>

            {/* Schedule fields in header */}
            <div className="sequence-schedule">
              <div className="schedule-header-field schedule-date">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  ref={dateRef}
                  type="date"
                  value={sequence.date}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(event) => update("date", event.target.value)}
                />
              </div>

              <div className="schedule-header-field">
                <Form.Label>De</Form.Label>
                <Form.Control
                  ref={startTimeRef}
                  type="time"
                  value={sequence.startTime}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(event) =>
                    update("startTime", event.target.value)
                  }
                />
              </div>

              <div className="schedule-header-field">
                <Form.Label>À</Form.Label>
                <Form.Control
                  ref={endTimeRef}
                  type="time"
                  value={sequence.endTime}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(event) =>
                    update("endTime", event.target.value)
                  }
                />
              </div>

              <div className="schedule-header-field schedule-duration">
                <Form.Label>Durée</Form.Label>
                <div className="duration-display">
                  {calculateDuration(sequence.startTime, sequence.endTime) || "—"}
                </div>
              </div>
            </div>

            <Button
              type="button"
              variant="light"
              className="sequence-delete-button"
              onClick={() => onDelete(sequence.id)}
              title="Supprimer cette séquence"
              aria-label="Supprimer cette séquence"
            >
              <i className="bi bi-trash3" />
            </Button>
          </div>

          {/* Sequence content */}
          <div className="sequence-line">

            <div className="sequence-group objectives-group">
              <div className="sequence-group-title">
                Objectifs pédagogiques
              </div>

              <div className="sequence-group-fields">
                <div className="sequence-field objectives-field">
                  <div className="objectives-edit">
                    <ObjectiveEditor
                      objectives={sequence.objectives}
                      onChange={(value) => update("objectives", value)}
                    />
                  </div>

                  <div className="objectives-print">
                    {getValidatedObjectives(sequence.objectives).length > 0 ? (
                      <ul>
                        {getValidatedObjectives(sequence.objectives).map((objective) => (
                          <li key={objective.id}>
                            {formatObjective(objective)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span>—</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="sequence-group">
              <div className="sequence-group-title">Activités</div>

              <div className="sequence-group-fields">
                <div className="sequence-field learner-field">
                  <Form.Label>Actions apprenants</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={sequence.learnerActions}
                    onChange={(event) =>
                      update("learnerActions", event.target.value)
                    }
                    placeholder="Actions des apprenants..."
                  />

                  <div className="print-only">
                    <PrintableText value={sequence.learnerActions} />
                  </div>
                </div>

                <div className="sequence-field trainer-field">
                  <Form.Label>Actions formateur</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={sequence.trainerActions}
                    onChange={(event) =>
                      update("trainerActions", event.target.value)
                    }
                    placeholder="Actions du formateur..."
                  />

                  <div className="print-only">
                    <PrintableText value={sequence.trainerActions} />
                  </div>
                </div>
              </div>
            </div>

            <div className="sequence-group">
              <div className="sequence-group-title">Contenu et ressources</div>

              <div className="sequence-group-fields">
                <div className="sequence-field content-field">
                  <Form.Label>Contenu</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={sequence.content}
                    onChange={(event) => update("content", event.target.value)}
                    placeholder="Résumé du contenu..."
                  />

                  <div className="print-only">
                    <PrintableText value={sequence.content} />
                  </div>
                </div>

                <div className="sequence-field resources-field">
                  <Form.Label>Ressources</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={sequence.resources}
                    onChange={(event) => update("resources", event.target.value)}
                    placeholder="Ressources..."
                  />

                  <div className="print-only">
                    <PrintableText value={sequence.resources} />
                  </div>
                </div>
              </div>
            </div>

            <div className="sequence-group">
              <div className="sequence-group-title">Productions attendues</div>

              <div className="sequence-group-fields">
                <div className="sequence-field expected-field">
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={sequence.expectedWork}
                    onChange={(event) =>
                      update("expectedWork", event.target.value)
                    }
                    placeholder="Productions attendues..."
                  />

                  <div className="print-only">
                    <PrintableText value={sequence.expectedWork} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

SequenceCard.propTypes = {
  sequence: PropTypes.shape({
    id: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    startTime: PropTypes.string.isRequired,
    endTime: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    objectives: PropTypes.arrayOf(objectivePropType).isRequired,
    content: PropTypes.string.isRequired,
    learnerActions: PropTypes.string.isRequired,
    trainerActions: PropTypes.string.isRequired,
    resources: PropTypes.string.isRequired,
    expectedWork: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

/* Portaled to document.body and placed at the click position. */
function CategoryMenu({ x, y, onSelect, onClose }) {
  const menuRef = useRef(null);

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const padding = 8;

    menu.style.left = `${Math.max(
      padding,
      Math.min(x, window.innerWidth - menu.offsetWidth - padding)
    )}px`;
    menu.style.top = `${Math.max(
      padding,
      Math.min(y, window.innerHeight - menu.offsetHeight - padding)
    )}px`;
    menu.querySelector("button").focus();
  }, [x, y]);

  useEffect(() => {
    const handlePointerDown = ({ target }) => {
      if (!menuRef.current.contains(target)) onClose();
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      ref={menuRef}
      className="category-menu"
      role="menu"
      aria-label="Catégorie de la séquence"
    >
      {categories.map(({ value, color, icon }) => (
        <button
          key={value}
          type="button"
          role="menuitem"
          className={`dropdown-item category-${color}`}
          onClick={() => onSelect(value)}
        >
          <i className={`bi ${icon}`} />
          {value}
        </button>
      ))}
    </div>,
    document.body
  );
}

CategoryMenu.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default function IndexApp() {
  const [courseName, setCourseName] = useState("");
  const [trainerName, setTrainerName] = useState("");
  const [audience, setAudience] = useState("");
  const [sequences, setSequences] = useState([]);

  const [categoryMenu, setCategoryMenu] = useState(null);

  const pdfRef = useRef(null);

  const closeCategoryMenu = useCallback(() => setCategoryMenu(null), []);

  const openCategoryMenu = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    // Keyboard activation reports no pointer position.
    setCategoryMenu({
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.bottom,
    });
  };

  const addSequence = (category) => {
    setSequences((current) => [...current, createSequence(category)]);
    closeCategoryMenu();
  };

  const updateSequence = (id, field, value) =>
    setSequences((current) =>
      current.map((sequence) =>
        sequence.id === id ? { ...sequence, [field]: value } : sequence
      )
    );

  const deleteSequence = (id) =>
    setSequences((current) => current.filter((sequence) => sequence.id !== id));

  const preparePDFPageBreaks = (element) => {
    const cards = Array.from(
      element.querySelectorAll(".sequence-card")
    );

    const usablePageHeight = 210 - 3 - 15;

    cards.forEach((card) => {
      card.classList.remove("pdf-page-break-before");
    });

    const mmToPx = (mm) =>
      mm * (96 / 25.4);

    const usableHeightPx = mmToPx(usablePageHeight);


    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      const elementRect = element.getBoundingClientRect();

      const top = rect.top - elementRect.top;
      const height = rect.height;

      const pagePosition = top % usableHeightPx;
      const remainingSpace = usableHeightPx - pagePosition;

      // If the card does not fit in the remaining space,
      // move the entire card to the next page.
      if (
        pagePosition > 0 &&
        height <= usableHeightPx &&
        height > remainingSpace
      ) {
        card.classList.add("pdf-page-break-before");
      }
    });
  };
    
  const exportPDF = async () => {
    const element = pdfRef.current;

    if (!element || !canExportPDF) return;

    element.classList.add("pdf-exporting");

    try {
      await new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(resolve)
        )
      );

      // Calculate page breaks before rendering.
      preparePDFPageBreaks(element);

      await new Promise((resolve) =>
        requestAnimationFrame(resolve)
      );

      const exportWidth = element.scrollWidth;

      const pdf = await html2pdf()
        .set({
          margin: [6, 6, 10, 6],
          filename: `${courseName.trim().replace(/[/\\:*?"<>|]/g, "-")}.pdf`,
          image: {
            type: "jpeg",
            quality: 0.98,
          },
          html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            scrollX: 0,
            scrollY: 0,
            windowWidth: exportWidth,
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "landscape",
          },
          pagebreak: {
            mode: ["css", "legacy"],
            avoid: [".objective-row"],
          },
        })
        .from(element)
        .toPdf()
        .get("pdf");

      // Add page numbers to every page
      const totalPages = pdf.internal.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(120, 120, 120);

        pdf.text(
          `Page ${page} of ${totalPages}`,
          pageWidth / 2,
          pageHeight - 6,
          { align: "center" }
        );
      }

      pdf.save(
        `${courseName.trim().replace(/[/\\:*?"<>|]/g, "-")}.pdf`
      );

    } finally {
      element
        .querySelectorAll(".pdf-page-break-before")
        .forEach((card) =>
          card.classList.remove("pdf-page-break-before")
        );

      element.classList.remove("pdf-exporting");
    }
  };

  const canExportPDF =
    courseName?.trim() &&
    trainerName?.trim() &&
    audience?.trim() &&
    sequences?.length > 0;

  
  const handleOnDragEnd = (event) => {
    const { active, over } = event;
    if (active.id === over?.id) {
      return;
    }
    setSequences((items) => {
      const oldIndex = items.findIndex((item) => item.id === active.id);
      const newIndex = items.findIndex((item) => item.id === over?.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  return (
    <Container fluid className="app-container" ref={pdfRef}>
      <header className="formation-header">
        <div className="formation-title-wrapper">
          <Form.Control
            as="textarea"
            rows={1}
            value={courseName}
            onChange={(event) => setCourseName(event.target.value)}
            onInput={autoResize}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                event.target.blur();
              }
            }}
            className="formation-title"
            placeholder="Nom de la formation"
            aria-label="Nom de la formation"
          />

          <h1 className="formation-title formation-title-print">
            {courseName}
          </h1>

          <i className="bi bi-pencil-fill edit-icon title-edit-icon" />
        </div>

        <div className="formation-details">
          <Form.Group className="formation-detail">
            <Form.Label>Nom du formateur</Form.Label>

            <div className="editable-field">
              <Form.Control
                type="text"
                value={trainerName}
                onChange={(event) => setTrainerName(event.target.value)}
                className="notion-field"
                placeholder="Nom du formateur"
              />
              <i className="bi bi-pencil-fill edit-icon" />
            </div>
          </Form.Group>

          <Form.Group className="formation-detail">
            <Form.Label>Public cible</Form.Label>

            <div className="editable-field">
              <Form.Control
                type="text"
                value={audience}
                onChange={(event) => setAudience(event.target.value)}
                className="notion-field"
                placeholder="Public cible"
              />
              <i className="bi bi-pencil-fill edit-icon" />
            </div>
          </Form.Group>
        </div>
      </header>

      <main>
        <div className="sequences-heading">
          <h2>Scénarisation pédagogique</h2>
          <span>{sequences.length} séquence(s)</span>
        </div>

        {sequences.length > 0 && (
          <div className="taxonomy-legend">
            <span className="legend-title">Niveaux taxonomiques</span>
            {taxonomyLevels.map(({ level, color }) => (
              <div className="legend-item" key={level}>
                <span className={`taxonomy-badge ${color}`}>
                  {taxonomyNumbers[level]}
                </span>
                <span>{level}</span>
              </div>
            ))}
          </div>
        )}

        <div className="sequences-list">
          <DndContext collisionDetection={closestCenter} onDragEnd={handleOnDragEnd}>
            <SortableContext items={sequences} strategy={verticalListSortingStrategy}>
              {sequences.map((sequence, index) => (
                <SequenceCard
                  key={sequence.id}
                  sequence={sequence}
                  index={index}
                  onChange={updateSequence}
                  onDelete={deleteSequence}
                />
              ))}
            </SortableContext>
          </DndContext>
        </div>

        <Button
          className="export-pdf-button pdf-hide"
          onClick={exportPDF}
          disabled={!canExportPDF}
          aria-label="Export PDF"
          title={
            canExportPDF
              ? "Export PDF"
              : "Veuillez remplir les informations obligatoires et ajouter au moins une séquence."
          }
        >
          <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
        </Button>

        <Button
          type="button"
          variant="primary"
          className="add-sequence-button"
          onClick={openCategoryMenu}
        >
          <i className="bi bi-plus-lg" />
          <span>Ajouter une séquence</span>
        </Button>

        {categoryMenu && (
          <CategoryMenu
            x={categoryMenu.x}
            y={categoryMenu.y}
            onSelect={addSequence}
            onClose={closeCategoryMenu}
          />
        )}
      </main>
    </Container>
  );
}