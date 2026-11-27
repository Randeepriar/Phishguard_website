
import {
  BrainCircuit,
  Database,
  Network,
  ShieldCheck,
  Microscope,
  Layers3,
  ChartNoAxesCombined,
  FileSearch,
  GitBranch,
} from "lucide-react";

const researchAreas = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "Hybrid CNN + XGBoost",
    category: "MODEL ARCHITECTURE",
    description:
      "Investigating a hybrid classification approach that combines convolutional neural networks with XGBoost to study phishing-related patterns.",
  },
  {
    number: "02",
    icon: Database,
    title: "Dataset preparation",
    category: "DATA ENGINEERING",
    description:
      "Working with phishing datasets through data inspection, cleaning, preprocessing, feature preparation and label analysis.",
  },
  {
    number: "03",
    icon: Network,
    title: "Multi-layer detection",
    category: "DETECTION DESIGN",
    description:
      "Exploring how different security indicators and analysis techniques can contribute to a unified detection workflow.",
  },
  {
    number: "04",
    icon: Microscope,
    title: "Explainable analysis",
    category: "MODEL INTERPRETATION",
    description:
      "Investigating how model predictions and relevant input features can be translated into understandable security insights.",
  },
];

const researchSteps = [
  {
    number: "01",
    title: "Dataset inspection",
    description:
      "Understand data structure, labels, missing values and potential inconsistencies.",
  },
  {
    number: "02",
    title: "Preprocessing",
    description:
      "Clean and prepare the data for meaningful model experimentation.",
  },
  {
    number: "03",
    title: "Model development",
    description:
      "Train and compare classification approaches using consistent evaluation procedures.",
  },
  {
    number: "04",
    title: "Evaluation",
    description:
      "Examine precision, recall, F1-score, confusion matrices and other relevant metrics.",
  },
];

const metrics = [
  {
    name: "Accuracy",
    description: "Overall proportion of correct predictions.",
  },
  {
    name: "Precision",
    description: "How many predicted phishing cases are actually phishing.",
  },
  {
    name: "Recall",
    description: "How many actual phishing cases are detected.",
  },
  {
    name: "F1-score",
    description: "Balance between precision and recall.",
  },
];

export default function ResearchPage() {
  return (
    <main className="research-hub">

      {/* RESEARCH HEADER */}

      <header className="research-header">
        <div className="research-breadcrumb">
          PHISHGUARD <span>/</span> RESEARCH & DEVELOPMENT
        </div>

        <div className="research-heading">
          <div>
            <span className="research-kicker">
              TECHNICAL RESEARCH / 2026
            </span>

            <h1>
              Research & Development
            </h1>

            <p>
              Exploring machine learning techniques, dataset
              methodology and explainable approaches to
              phishing and quishing detection.
            </p>
          </div>

          <div className="research-heading-icon">
            <Microscope size={39} strokeWidth={1.2} />
            <span>R&D / 001</span>
          </div>
        </div>

        <div className="research-meta">
          <span>DOMAIN: CYBERSECURITY</span>
          <span>FOCUS: PHISHING DETECTION</span>
          <span>METHOD: EXPERIMENTAL RESEARCH</span>
        </div>
      </header>

      {/* RESEARCH OVERVIEW */}

      <section className="research-section">
        <div className="research-section-label">
          <span>01</span>
          RESEARCH OVERVIEW
        </div>

        <div className="research-section-content">
          <h2>
            Beyond a simple
            <br />
            classification result.
          </h2>

          <p className="research-lead">
            PhishGuard explores how machine learning and
            security analysis can work together to examine
            suspicious digital content.
          </p>

          <p className="research-body">
            The research focuses on phishing classification,
            data preparation, model experimentation and
            communicating detection outcomes. Rather than
            relying on a single performance metric, the
            objective is to investigate how models behave,
            where they make mistakes and how their results
            can be interpreted.
          </p>
        </div>
      </section>

      {/* RESEARCH AREAS */}

      <section className="research-section research-areas-section">
        <div className="research-section-label">
          <span>02</span>
          AREAS OF INVESTIGATION
        </div>

        <div className="research-section-content">
          <div className="research-subheading">
            <h2>What we're studying.</h2>
            <p>
              The technical areas guiding PhishGuard's
              research and development.
            </p>
          </div>

          <div className="research-area-list">
            {researchAreas.map((item) => {
              const Icon = item.icon;

              return (
                <article className="research-area-item" key={item.number}>
                  <span className="research-area-number">
                    {item.number}
                  </span>

                  <div className="research-area-icon">
                    <Icon size={24} />
                  </div>

                  <div className="research-area-copy">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODEL ARCHITECTURE */}

      <section className="research-section">
        <div className="research-section-label">
          <span>03</span>
          MODEL ARCHITECTURE
        </div>

        <div className="research-section-content">
          <h2>Exploring a hybrid approach.</h2>

          <p className="research-body">
            One of the project's research directions is a
            hybrid CNN and XGBoost architecture. It explores
            combining learned representations with
            feature-based classification.
          </p>

          <div className="research-model">
            <div className="research-model-heading">
              <Layers3 size={21} />
              <span>CONCEPTUAL MODEL WORKFLOW</span>
            </div>

            <div className="research-model-flow">
              <div className="research-model-node">
                <Database size={23} />
                <strong>Input data</strong>
                <span>Prepared features</span>
              </div>

              <div className="research-model-connector">
                <span />
              </div>

              <div className="research-model-node">
                <BrainCircuit size={23} />
                <strong>CNN</strong>
                <span>Learned patterns</span>
              </div>

              <div className="research-model-connector">
                <span />
              </div>

              <div className="research-model-node">
                <Network size={23} />
                <strong>XGBoost</strong>
                <span>Classification</span>
              </div>
            </div>

            <p className="research-model-caption">
              Conceptual illustration of the research direction.
              This is not a claim that every stage is currently
              integrated into the deployed application.
            </p>
          </div>
        </div>
      </section>

      {/* DATASET METHODOLOGY */}

      <section className="research-section">
        <div className="research-section-label">
          <span>04</span>
          DATA & METHODOLOGY
        </div>

        <div className="research-section-content">
          <h2>Reliable results start with reliable data.</h2>

          <p className="research-body">
            Dataset quality is an important part of phishing
            detection research. The project investigates
            preparation and evaluation of phishing data,
            including the Unified Phishing dataset associated
            with the Canadian Institute for Cybersecurity.
          </p>

          <div className="research-method-grid">
            <article>
              <Database size={23} />
              <h3>Data quality</h3>
              <p>
                Inspect missing values, duplicates, label
                consistency and data distribution.
              </p>
            </article>

            <article>
              <GitBranch size={23} />
              <h3>Data preparation</h3>
              <p>
                Apply appropriate preprocessing and
                feature preparation procedures.
              </p>
            </article>

            <article>
              <ChartNoAxesCombined size={23} />
              <h3>Model comparison</h3>
              <p>
                Compare experimental models using
                consistent evaluation methods.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* EVALUATION */}

      <section className="research-section">
        <div className="research-section-label">
          <span>05</span>
          EVALUATION FRAMEWORK
        </div>

        <div className="research-section-content">
          <h2>Performance means more than accuracy.</h2>

          <p className="research-body">
            A phishing detection model should be evaluated
            from multiple perspectives. In particular,
            false negatives and false positives matter
            when assessing practical detection behaviour.
          </p>

          <div className="research-metric-list">
            {metrics.map((metric, index) => (
              <div className="research-metric" key={metric.name}>
                <span>0{index + 1}</span>
                <strong>{metric.name}</strong>
                <p>{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIMENTAL PROCESS */}

      <section className="research-section">
        <div className="research-section-label">
          <span>06</span>
          EXPERIMENTAL PROCESS
        </div>

        <div className="research-section-content">
          <h2>From raw data to evaluation.</h2>

          <div className="research-process">
            {researchSteps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH INTEGRITY */}

      <section className="research-integrity">
        <ShieldCheck size={25} />

        <div>
          <span>RESEARCH INTEGRITY</span>
          <h2>Evidence before claims.</h2>
          <p>
            Model performance figures, dataset statistics
            and experimental conclusions will be presented
            only when supported by verified evaluation
            results. Research exploration and deployed
            application capabilities are treated separately.
          </p>
        </div>
      </section>

      {/* FOOTER SIGNATURE */}

      <div className="research-ending">
        <span>PHISHGUARD / RESEARCH & DEVELOPMENT</span>
        <span>CHECK BEFORE YOU TRUST.</span>
      </div>

    </main>
  );
}
