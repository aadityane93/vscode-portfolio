import { getPapers } from './api/papers';
import styles from '../styles/PapersPage.module.css';

const PapersPage = ({ papers }) => {
  return (
    <>
      <h3>Articles | Papers | Reports | Presentations</h3>
      <br/>
      <hr/>
      <div className={styles.container}>
          <div className={styles.card}>
            <div className={styles.content}>
              <h3>Large-Scale Transformer Pretraining for Single-Cell Transcriptomics</h3>
              <p>
                <strong>Abstract:</strong> This presentation examined scFoundation,
                a 100-million-parameter Transformer pretrained on over 50 million
                human single-cell RNA sequencing profiles. Its xTrimoGene encoder
                processed nonzero gene expression values and sequencing depth
                tokens. The decoder used approximate attention to reconstruct
                expression across the full gene set. Embeddings from the frozen
                model improved drug response prediction in DeepCDR. Across three
                datasets, GEARS predicted the effects of genetic perturbations
                more accurately with these embeddings.
              </p>
              <div className={styles.cta}>
                <a
                  href="/vscode-portfolio/Scientific%20Discovery.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.underline}
                >
                  Read
                </a>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.content}>
              <h3>Transformers Made Simple</h3>
              <p>
                <strong>Abstract:</strong> The Transformer combines token embeddings
                with sinusoidal positional encodings to represent token identity
                and sequence order. Each attention head applies softmax to scaled
                query–key dot products, then uses the resulting weights to
                aggregate value vectors. The encoder uses bidirectional
                self-attention. The decoder uses causal self-attention to prevent
                access to future tokens and cross-attention to incorporate the
                encoder’s output.
              </p>
              <div className={styles.cta}>
                <a
                  href="/vscode-portfolio/Ai%20Seminar%20Presentation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.underline}
                >
                  Read
                </a>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.content}>
              <h3>Machine Learning for Sperm Morphology Classification</h3>
              <p>
                <strong>Abstract:</strong> We compared three machine learning models
                on 3,000 microscope images to distinguish normal sperm, abnormal
                sperm, and non-sperm objects. Using color statistics and histograms,
                the random forest achieved the highest accuracy at 68%. All three
                models struggled to distinguish normal from abnormal sperm.
              </p>
              <div className={styles.cta}>
                <a
                  href="/vscode-portfolio/machine_learning_presentation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.underline}
                >
                  Read
                </a>
              </div>
            </div>
          </div>

          <div key="a" className={styles.card}>
            <div className={styles.content}>
              <h3>A Short Report On Predictive Models for Condition Monitoring of Hydraulic Systems</h3>
              <p><strong>Abstract:</strong> Report on machine learning models for Predictive Maintainance of Hydraulic Systems</p>
              <div className={styles.cta}>
                <a
                  href="/vscode-portfolio/short_report.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.underline}
                >
                  Read
                </a>
              </div>
            </div>
          </div>


          <div key="a" className={styles.card}>
            <div className={styles.content}>
              <h3>A paper on Rainwater Harvesting System on Urban Areas for
              Sustainability (Uni Assignment)</h3>
              <p><strong>Abstract:</strong> This study assesses the
                  suitability of Rainwater Harvesting with the focus on Roof Top
                  Rainwater Harvesting model in urban areas. This paper gives an
                  overview of RWHS that can be harvested during monsoon and
                  gives the analyzed and interpreted framework of calculation of
                  catchment area, discharge, and tank design.</p>
              <div className={styles.cta}>
                <a
                  href="/vscode-portfolio/scientific_paper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.underline}
                >
                  Read
                </a>
              </div>
            </div>
          </div>
      </div>
    </>
  );
};

export async function getStaticProps() {
  const papers = getPapers();

  return {
    props: { title: 'Papers', papers },
  };
}

export default PapersPage;
