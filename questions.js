const questions = [
  {
    section: "drugs",
    question: "Salbutamol is a:",
    options: [
      "Corticosteroid",
      "Beta-adrenergic receptor agonist",
      "Alpha-adrenergic agonist",
      "Anticholinergic"
    ],
    answer: 1,
    explanation: "Salbutamol is a SABA (short-acting beta-2 agonist) used in acute asthma relief."
  },
  {
    section: "drugs",
    question: "Beclomethasone is a:",
    options: [
      "Corticosteroid",
      "Beta-blocker",
      "Leukotriene antagonist",
      "Antihistamine"
    ],
    answer: 0,
    explanation: "Beclomethasone is an inhaled corticosteroid used in asthma maintenance."
  },
  {
    section: "drugs",
    question: "Montelukast belongs to:",
    options: [
      "Leukotriene receptor antagonist",
      "Corticosteroid",
      "Anticholinergic",
      "Beta-agonist"
    ],
    answer: 0,
    explanation: "Montelukast blocks leukotriene receptors, preventing airway inflammation."
  },
  {
    section: "drugs",
    question: "Theophylline acts as a:",
    options: [
      "Mucolytic",
      "Bronchodilator",
      "Antihistamine",
      "Antibiotic"
    ],
    answer: 1,
    explanation: "Theophylline is a bronchodilator that relaxes airway smooth muscle."
  },
   {
    section: "drugs",
    question: "Ipratropium bromide is a:",
    options: [
      "Anticholinergic bronchodilator",
      "LABA",
      "Corticosteroid",
      "Antihistamine"
    ],
    answer: 0,
    explanation: "Ipratropium is a short-acting anticholinergic bronchodilator."
  },
     {
    section: "drugs",
    question: "Main adverse effect of Theophylline is:",
    options: [
      "Cardiac arrhythmia",
      "Cough",
      "Weight gain",
      "Constipation"
    ],
    answer: 0,
    explanation: "Theophylline toxicity may cause arrhythmias and seizures."
  },
  {
    section: "drugs",
    question: "Budesonide is a:",
    options: [
      "Inhaled corticosteroid",
      "Mucolytic",
      "Antifungal",
      "LABA"
    ],
    answer: 0,
    explanation: "Budesonide is an inhaled corticosteroid used for long-term asthma control."
  },
     {
    section: "drugs",
    question: "Rifampicin causes _____ discoloration of urine.",
    options: [
      "Red-orange",
      "Black",
      "White",
      "Blue"
    ],
    answer: 0,
    explanation: "Rifampicin commonly causes red-orange urine, sweat, and tears."
  },
  {
    section: "drugs",
    question: "Isoniazid toxicity includes:",
    options: [
      "Hepatotoxicity",
      "Nephrotoxicity",
      "Cardiotoxicity",
      "Neurotoxicity"
    ],
    answer: 0,
    explanation: "Isoniazid may cause hepatotoxicity and peripheral neuropathy."
  },
  {
    section: "drugs",
    question: "Ethambutol side effect is:",
    options: [
      "Optic neuritis",
      "Tinnitus",
      "Hepatitis",
      "Skin rash"
    ],
    answer: 0,
    explanation: "Ethambutol may cause optic neuritis leading to vision problems."
  },
  {
    section: "drugs",
    question: "Pyrazinamide side effect is:",
    options: [
      "Hyperuricemia",
      "Hair loss",
      "Constipation",
      "Hypotension"
    ],
    answer: 0,
    explanation: "Pyrazinamide can increase uric acid levels, causing gout attacks."
  },
  {
    section: "drugs",
    question: "Streptomycin toxicity is mainly:",
    options: [
      "Ototoxicity",
      "Hepatotoxicity",
      "Renal stones",
      "Anemia"
    ],
    answer: 0,
    explanation: "Streptomycin may cause ototoxicity and nephrotoxicity."
  },
  {
    section: "drugs",
    question: "Acetylcysteine acts as a:",
    options: [
      "Mucolytic",
      "Corticosteroid",
      "LABA",
      "Antihistamine"
    ],
    answer: 0,
    explanation: "Acetylcysteine reduces mucus viscosity and is used as a mucolytic."
  },
  {
    section: "drugs",
    question: "Diphenhydramine is an example of:",
    options: [
      "Antihistamine",
      "Antibiotic",
      "LABA",
      "Anticholinergic"
    ],
    answer: 0,
    explanation: "Diphenhydramine is a first-generation antihistamine."
  },
  {
    section: "drugs",
    question: "Pseudoephedrine is a:",
    options: [
      "Nasal decongestant",
      "Corticosteroid",
      "Antihistamine",
      "Mucolytic"
    ],
    answer: 0,
    explanation: "Pseudoephedrine is a nasal decongestant that shrinks nasal blood vessels."
  }
];
//=== Normal values ===
questions.push(
  {
    section: "Normal values",
    question: "What is the normal range of arterial blood pH?",
    options: ["7.25 - 7.35", "7.35 - 7.45", "7.45 - 7.55", "7.50 - 7.60"],
    answer: 1,
    explanation: "Normal arterial pH is 7.35–7.45; values below indicate acidosis, and above indicate alkalosis."
  },
  {
    section: "Normal values",
    question: "What is the normal range for arterial PaCO₂ (partial pressure of carbon dioxide)?",
    options: ["25 - 35 mmHg", "35 - 45 mmHg", "45 - 55 mmHg", "55 - 65 mmHg"],
    answer: 1,
    explanation: "Normal PaCO₂ is 35–45 mmHg; increased levels cause respiratory acidosis, decreased levels cause alkalosis."
  },
  {
    section: "Normal values",
    question: "What is the normal range for arterial bicarbonate (HCO₃⁻)?",
    options: ["18 - 22 mEq/L", "22 - 26 mEq/L", "26 - 30 mEq/L", "30 - 34 mEq/L"],
    answer: 1,
    explanation: "Normal bicarbonate is 22–26 mEq/L; it reflects the metabolic component of acid–base balance."
  },
  {
    section: "Normal values",
    question: "What is the normal range for arterial PaO₂ (partial pressure of oxygen)?",
    options: ["60 - 80 mmHg", "75 - 100 mmHg", "90 - 110 mmHg", "100 - 120 mmHg"],
    answer: 1,
    explanation: "Normal PaO₂ is 75–100 mmHg; values below 80 mmHg indicate hypoxemia."
  },
  {
    section: "Normal values",
    question: "What is the normal range for arterial oxygen saturation (SaO₂)?",
    options: ["85% - 90%", "90% - 95%", "95% - 100%", "100% - 105%"],
    answer: 2,
    explanation: "Normal oxygen saturation is 95–100%; levels below 90% suggest significant hypoxia."
  },
  {
    section: "Normal values",
    question: "What is the normal hemoglobin (Hb) level for adult males?",
    options: ["10 - 12 g/dL", "12 - 14 g/dL", "13 - 17 g/dL", "15 - 19 g/dL"],
    answer: 2,
    explanation: "Normal male hemoglobin is 13–17 g/dL. Low levels may cause decreased oxygen-carrying capacity."
  },
  {
    section: "Normal values",
    question: "What is the normal hemoglobin (Hb) level for adult females?",
    options: ["10 - 12 g/dL", "12 - 15 g/dL", "13 - 17 g/dL", "15 - 18 g/dL"],
    answer: 1,
    explanation: "Normal female hemoglobin is 12–15 g/dL; lower levels indicate anemia or chronic respiratory illness."
  },
  {
    section: "Normal values",
    question: "What is the normal hematocrit (Hct) value for adult males?",
    options: ["35% - 40%", "40% - 50%", "45% - 55%", "50% - 60%"],
    answer: 1,
    explanation: "Normal male hematocrit is 40–50%; it represents the proportion of red cells in blood."
  },
  {
    section: "Normal values",
    question: "What is the normal hematocrit (Hct) value for adult females?",
    options: ["30% - 40%", "35% - 47%", "40% - 50%", "45% - 55%"],
    answer: 1,
    explanation: "Normal female hematocrit is 35–47%. Decreased values indicate anemia, which affects oxygen transport."
  }
);
// === Physiology & Anatomy ===
questions.push(
  {
    section: "physiology",
    question: "The normal respiratory rate in adults is:",
    options: ["8–10/min", "12–20/min", "20–30/min", "30–40/min"],
    answer: 1,
    explanation: "Normal adult respiratory rate is 12–20 breaths per minute."
  },
  {
    section: "physiology",
    question: "The main muscle of respiration is:",
    options: ["Intercostal muscle", "Abdominal muscle", "Diaphragm", "Scalene"],
    answer: 2,
    explanation: "The diaphragm is the chief muscle of respiration."
  },
  {
    section: "physiology",
    question: "The normal tidal volume in adults is approximately:",
    options: ["100 mL", "200 mL", "500 mL", "1500 mL"],
    answer: 2,
    explanation: "Tidal volume is ~500 mL of air per breath."
  },
  {
    section: "physiology",
    question: "Which part of the brain controls respiration?",
    options: ["Cerebrum", "Medulla oblongata", "Cerebellum", "Thalamus"],
    answer: 1,
    explanation: "The medulla oblongata regulates breathing rhythm."
  },
  {
    section: "physiology",
    question: "The functional unit of the lung is:",
    options: ["Bronchus", "Bronchiole", "Alveolus", "Pleura"],
    answer: 2,
    explanation: "The alveolus is the site of gas exchange in the lung."
  },
  {
    section: "physiology",
    question: "The volume of air remaining in lungs after maximal expiration is:",
    options: ["Tidal volume", "Residual volume", "Vital capacity", "Inspiratory capacity"],
    answer: 1,
    explanation: "Residual volume remains after forceful exhalation."
  },
   {
    section: "physiology",
    question: "The main site of gas exchange in the lungs is:",
    options: ["Trachea", "Alveoli", "Bronchi", "Pleural cavity"],
    answer: 1,
    explanation: "Gas exchange occurs across alveolar membranes."
  },
  {
    section: "physiology",
    question: "The total lung capacity in an adult is about:",
    options: ["2 L", "3 L", "6 L", "8 L"],
    answer: 2,
    explanation: "Adult total lung capacity is approximately 6 liters."
  },
  {
    section: "physiology",
    question: "Surfactant is secreted by:",
    options: ["Type I alveolar cells", "Type II alveolar cells", "Endothelial cells", "Goblet cells"],
    answer: 1,
    explanation: "Type II alveolar cells secrete surfactant."
  },
  {
    section: "physiology",
    question: "Surfactant helps to:",
    options: ["Increase alveolar collapse", "Decrease surface tension", "Increase mucus secretion", "Increase O₂ solubility"],
    answer: 1,
    explanation: "Surfactant reduces alveolar surface tension and prevents collapse."
  },
    {
    section: "physiology",
    question: "The pleural cavity contains:",
    options: ["Air", "Blood", "Serous fluid", "Lymph"],
    answer: 2,
    explanation: "A thin layer of serous fluid lubricates pleural surfaces."
  },
  {
    section: "physiology",
    question: "The right lung has how many lobes?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 1,
    explanation: "Right lung has 3 lobes: upper, middle, lower."
  },
  {
    section: "physiology",
    question: "The left lung has how many lobes?",
    options: ["One", "Two", "Three", "Four"],
    answer: 1,
    explanation: "Left lung has 2 lobes: upper and lower."
  },
  {
    section: "physiology",
    question: "Which cartilage prevents collapse of trachea?",
    options: ["Elastic cartilage", "Hyaline cartilage", "Fibrous cartilage", "Costal cartilage"],
    answer: 1,
    explanation: "Trachea is supported by C-shaped hyaline cartilage rings."
  },
     {
    section: "physiology",
    question: "Which nerve supplies the diaphragm?",
    options: ["Vagus nerve", "Phrenic nerve", "Intercostal nerve", "Accessory nerve"],
    answer: 1,
    explanation: "The phrenic nerve (C3–C5) innervates the diaphragm."
  }
);
// === Pathology & Diseases ===
questions.push(
  {
    section: "pathology",
    question: "The most common cause of community-acquired pneumonia is:",
    options: ["Mycobacterium tuberculosis", "Klebsiella pneumoniae", "Streptococcus pneumoniae", "Influenza virus"],
    answer: 2,
    explanation: "Streptococcus pneumoniae is the most common cause of community-acquired pneumonia."
  },
  {
    section: "pathology",
    question: "The most common cause of hospital-acquired pneumonia is:",
    options: ["Streptococcus pneumoniae", "Pseudomonas aeruginosa", "Haemophilus influenzae", "Mycoplasma pneumoniae"],
    answer: 1,
    explanation: "Pseudomonas aeruginosa is a frequent cause of hospital-acquired pneumonia."
  },
  {
    section: "pathology",
    question: "The hallmark symptom of asthma is:",
    options: ["Wheezing", "Cough with sputum", "Chest pain", "Hemoptysis"],
    answer: 0,
    explanation: "Asthma typically presents with wheezing due to airway narrowing."
  },
   {
    section: "pathology",
    question: "Blue bloater is a term used for:",
    options: ["Asthma", "Chronic bronchitis", "Emphysema", "Pneumonia"],
    answer: 1,
    explanation: "Chronic bronchitis patients are termed 'blue bloaters' due to cyanosis and fluid retention."
  },
  {
    section: "pathology",
    question: "Pink puffer is a term used for:",
    options: ["Emphysema", "Asthma", "Bronchiectasis", "Pulmonary embolism"],
    answer: 0,
    explanation: "Emphysema patients are called 'pink puffers' due to hyperventilation maintaining oxygenation."
  },
  {
    section: "pathology",
    question: "The most common cause of lung cancer is:",
    options: ["Alcohol", "Cigarette smoking", "Air pollution", "Genetic factors"],
    answer: 1,
    explanation: "Cigarette smoking is the major cause of lung cancer."
  },
  {
    section: "pathology",
    question: "The most common type of lung cancer is:",
    options: ["Squamous cell carcinoma", "Adenocarcinoma", "Small cell carcinoma", "Large cell carcinoma"],
    answer: 1,
    explanation: "Adenocarcinoma is the most common lung cancer, especially in nonsmokers."
  },
    {
    section: "pathology",
    question: "The most common cause of hemoptysis worldwide is:",
    options: ["Pneumonia", "Tuberculosis", "COPD", "Lung abscess"],
    answer: 1,
    explanation: "Tuberculosis is the most common global cause of hemoptysis."
  },
  {
    section: "pathology",
    question: "A Ghon focus is seen in:",
    options: ["Asthma", "Pneumonia", "Primary tuberculosis", "Bronchitis"],
    answer: 2,
    explanation: "A Ghon focus is a lesion of primary tuberculosis."
  },
  {
    section: "pathology",
    question: "Which condition is characterized by permanent dilatation of bronchi?",
    options: ["Emphysema", "Bronchiectasis", "Asthma", "Pneumonia"],
    answer: 1,
    explanation: "Bronchiectasis is irreversible dilatation of bronchi."
  },
   {
    section: "pathology",
    question: "In pleural effusion, fluid collects in the:",
    options: ["Peritoneal cavity", "Pericardial cavity", "Pleural cavity", "Alveoli"],
    answer: 2,
    explanation: "Pleural effusion is abnormal fluid collection in pleural space."
  },
   {
    section: "pathology",
    question: "Cor pulmonale is defined as:",
    options: ["Right heart failure due to lung disease", "Left heart failure due to hypertension", "Heart failure due to pneumonia", "Valvular heart disease"],
    answer: 0,
    explanation: "Cor pulmonale is right-sided heart failure caused by pulmonary hypertension."
  }
);
// === Investigations & Diagnosis ===
questions.push(
  {
    section: "investigations",
    question: "The gold standard investigation for pulmonary embolism is:",
    options: ["Chest X-ray", "ECG", "CT pulmonary angiography", "Echocardiography"],
    answer: 2,
    explanation: "CT pulmonary angiography is the gold standard for diagnosing pulmonary embolism."
  },
  {
    section: "investigations",
    question: "Mantoux test is used for diagnosis of:",
    options: ["Asthma", "Tuberculosis", "COPD", "Pneumonia"],
    answer: 1,
    explanation: "Mantoux test measures delayed hypersensitivity to tuberculin and is used in TB screening."
  },
  {
    section: "investigations",
    question: "Acid-fast bacilli (AFB) in sputum is diagnostic of:",
    options: ["COPD", "Asthma", "Tuberculosis", "Pneumonia"],
    answer: 2,
    explanation: "Sputum AFB positivity confirms pulmonary tuberculosis."
  },
  {
    section: "investigations",
    question: "Which stain is used to identify Mycobacterium tuberculosis?",
    options: ["Gram stain", "Ziehl-Neelsen stain", "Giemsa stain", "Silver stain"],
    answer: 1,
    explanation: "Ziehl-Neelsen stain is used for acid-fast bacilli such as Mycobacterium tuberculosis."
  },
  {
    section: "investigations",
    question: "Which investigation best shows pleural effusion?",
    options: ["ECG", "Chest X-ray", "Spirometry", "Bronchoscopy"],
    answer: 1,
    explanation: "Chest X-ray (PA or lateral decubitus view) is best for pleural effusion."
  },
  {
    section: "investigations",
    question: "Arterial blood gas analysis measures all EXCEPT:",
    options: ["pH", "PaO₂", "PaCO₂", "Hemoglobin"],
    answer: 3,
    explanation: "ABG analysis measures pH, oxygen, and CO₂, but not hemoglobin concentration."
  },
  {
    section: "investigations",
    question: "The normal PaO₂ in arterial blood is:",
    options: ["40 mmHg", "60 mmHg", "80–100 mmHg", "120 mmHg"],
    answer: 2,
    explanation: "Normal arterial oxygen pressure is 80–100 mmHg."
  },
  {
    section: "investigations",
    question: "The normal PaCO₂ in arterial blood is:",
    options: ["10–20 mmHg", "20–30 mmHg", "35–45 mmHg", "50–60 mmHg"],
    answer: 2,
    explanation: "Normal arterial CO₂ is 35–45 mmHg."
  },
  {
    section: "investigations",
    question: "The normal bicarbonate (HCO₃⁻) level in blood is:",
    options: ["10–15 mmol/L", "20–24 mmol/L", "22–26 mmol/L", "28–30 mmol/L"],
    answer: 2,
    explanation: "Serum bicarbonate is normally 22–26 mmol/L."
  },
  {
    section: "investigations",
    question: "Which test is most useful in measuring airflow obstruction in asthma?",
    options: ["ECG", "Peak expiratory flow rate (PEFR)", "Chest X-ray", "ABG"],
    answer: 1,
    explanation: "PEFR is commonly used to monitor asthma severity."
  },
   {
    section: "investigations",
    question: "A bronchoscopic biopsy is useful in diagnosis of:",
    options: ["Lung cancer", "COPD", "Asthma", "Emphysema"],
    answer: 0,
    explanation: "Bronchoscopy with biopsy helps confirm lung cancer."
  }
  );
// === Tuberculosis ===
questions.push(
  {
    section: "tb",
    question: "The causative organism of tuberculosis is:",
    options: ["Mycobacterium leprae", "Mycobacterium tuberculosis", "Mycobacterium avium", "Mycobacterium bovis"],
    answer: 1,
    explanation: "Pulmonary TB is caused by Mycobacterium tuberculosis."
  },
  {
    section: "tb",
    question: "The main route of transmission of pulmonary TB is:",
    options: ["Feco-oral", "Sexual contact", "Droplet infection", "Blood transfusion"],
    answer: 2,
    explanation: "TB is transmitted via airborne droplet infection."
  },
  {
    section: "tb",
    question: "The first-line drug for tuberculosis treatment is:",
    options: ["Acyclovir", "Rifampicin", "Amphotericin B", "Penicillin"],
    answer: 1,
    explanation: "Rifampicin is a key first-line drug in TB management."
  },
  {
    section: "tb",
    question: "Isoniazid acts by inhibiting:",
    options: ["RNA synthesis", "DNA synthesis", "Mycolic acid synthesis", "Protein synthesis"],
    answer: 2,
    explanation: "Isoniazid inhibits mycolic acid synthesis in the mycobacterial cell wall."
  },
  {
    section: "tb",
    question: "Rifampicin commonly causes:",
    options: ["Yellow discoloration of teeth", "Red-orange discoloration of urine", "Blue discoloration of nails", "Greenish sputum"],
    answer: 1,
    explanation: "Rifampicin produces red-orange discoloration of urine, sweat, and tears."
  },
  {
    section: "tb",
    question: "The most common side effect of isoniazid is:",
    options: ["Hepatotoxicity", "Nephrotoxicity", "Ototoxicity", "Cardiotoxicity"],
    answer: 0,
    explanation: "Isoniazid is associated with hepatotoxicity and neuropathy."
  },
  {
    section: "tb",
    question: "Pyridoxine is given along with isoniazid to prevent:",
    options: ["Peripheral neuropathy", "Hepatitis", "Ototoxicity", "Rash"],
    answer: 0,
    explanation: "Isoniazid may cause pyridoxine deficiency leading to neuropathy; supplementation prevents it."
  },
  {
    section: "tb",
    question: "The DOTS strategy in tuberculosis stands for:",
    options: [
      "Directly Observed Treatment, Short-course",
      "Daily Oral Treatment Schedule",
      "Drug-Oriented Therapy System",
      "Direct Observation of TB Symptoms"
    ],
    answer: 0,
    explanation: "DOTS = Directly Observed Treatment, Short-course, recommended by WHO."
  },
     
  {
    section: "tb",
    question: "Which drug is avoided in TB patients with optic neuritis?",
    options: ["Rifampicin", "Ethambutol", "Pyrazinamide", "Isoniazid"],
    answer: 1,
    explanation: "Ethambutol is contraindicated in optic neuritis due to risk of vision loss."
  }
    );
// === COPD & Asthma ===
questions.push(
  {
    section: "copd_asthma",
    question: "The hallmark symptom of COPD is:",
    options: ["Chest pain", "Chronic cough with sputum", "Hemoptysis", "Stridor"],
    answer: 1,
    explanation: "Chronic cough with sputum production is the hallmark of COPD."
  },
  {
    section: "copd_asthma",
    question: "The main risk factor for COPD is:",
    options: ["Dust allergy", "Smoking", "Alcohol intake", "Obesity"],
    answer: 1,
    explanation: "Cigarette smoking is the leading cause of COPD."
  },
  {
    section: "copd_asthma",
    question: "The classical finding in emphysema is:",
    options: ["Barrel-shaped chest", "Clubbing", "Kyphosis", "Pleuritic pain"],
    answer: 0,
    explanation: "Barrel-shaped chest is due to lung hyperinflation ( Air trapping )in emphysema."
  },
   {
    section: "copd_asthma",
    question: "Theophylline is used in COPD because it is a:",
    options: ["Beta-blocker", "Bronchodilator", "Antibiotic", "Steroid"],
    answer: 1,
    explanation: "Theophylline is a bronchodilator that relaxes airway smooth muscle."
  },
  {
    section: "copd_asthma",
    question: "Oxygen therapy in COPD should be given carefully to avoid:",
    options: ["Pulmonary edema", "Respiratory depression", "Hypertension", "Hyperglycemia"],
    answer: 1,
    explanation: "High oxygen can suppress hypoxic drive, leading to respiratory depression in COPD."
  },
  {
    section: "copd_asthma",
    question: "Which of the following is common cause of wheezing:",
    options: ["Asthma", "Pneumonia", "Tuberculosis", "Pulmonary Embolism"],
    answer: 0,
    explanation: "Asthma is common cause of wheezing."
  },
   {
    section: "copd_asthma",
    question: "The diagnostic tool to confirm COPD is:",
    options: ["Chest X-ray", "Spirometry", "CT scan", "ECG"],
    answer: 1,
    explanation: "Spirometry is the gold standard for diagnosing COPD."
  },
   {
    section: "copd_asthma",
    question: "The hallmark clinical feature of asthma is:",
    options: ["Wheeze", "Clubbing", "Hemoptysis", "Chest deformity"],
    answer: 0,
    explanation: "Wheezing due to bronchospasm is the hallmark of asthma."
  },
  {
    section: "copd_asthma",
    question: "Status asthmaticus refers to:",
    options: [
      "Chronic mild asthma",
      "Severe acute asthma not relieved by bronchodilators",
      "Intermittent asthma",
      "Exercise-induced asthma"
    ],
    answer: 1,
    explanation: "Status asthmaticus is a life-threatening asthma attack unresponsive to bronchodilators."
  },
  {
    section: "copd_asthma",
    question: "Salbutamol acts on:",
    options: ["Alpha receptors", "Beta-2 adrenergic receptors", "Muscarinic receptors", "Dopamine receptors"],
    answer: 1,
    explanation: "Salbutamol is a beta-2 adrenergic receptor agonist."
  },
  {
    section: "copd_asthma",
    question: "The drug of choice for acute asthma attack is:",
    options: ["Inhaled corticosteroids", "Salbutamol", "Montelukast", "Tiotropium"],
    answer: 1,
    explanation: "Salbutamol, a SABA, is used for immediate relief in asthma attacks."
  },
  {
    section: "copd_asthma",
    question: "A leukotriene receptor antagonist used in asthma is:",
    options: ["Montelukast", "Prednisolone", "Ipratropium", "Salmeterol"],
    answer: 0,
    explanation: "Montelukast is a leukotriene receptor antagonist."
  },
  {
    section: "copd_asthma",
    question: "Inhaled corticosteroids in asthma mainly reduce:",
    options: ["Bronchospasm", "Airway inflammation", "Pulmonary edema", "Emphysema"],
    answer: 1,
    explanation: "ICS reduce airway inflammation, improving asthma control."
  },
 
   {
    section: "copd_asthma",
    question: "Which immunoglobulin is elevated in allergic asthma?",
    options: ["IgA", "IgE", "IgG", "IgM"],
    answer: 1,
    explanation: "IgE is typically elevated in allergic asthma."
  }
  );
// === Pneumonia & Lung Infections ===
questions.push(
  {
    section: "pneumonia",
    question: "The most common cause of community-acquired pneumonia (CAP) is:",
    options: ["Klebsiella pneumoniae", "Mycoplasma pneumoniae", "Streptococcus pneumoniae", "Legionella"],
    answer: 2,
    explanation: "Streptococcus pneumoniae is the most common cause of CAP."
  },
  {
    section: "pneumonia",
    question: "The most common cause of hospital-acquired pneumonia is:",
    options: ["Pseudomonas aeruginosa", "Streptococcus pneumoniae", "Mycobacterium tuberculosis", "Haemophilus influenzae"],
    answer: 0,
    explanation: "Pseudomonas aeruginosa is the leading cause of hospital-acquired pneumonia."
  },
  {
    section: "pneumonia",
    question: "Atypical pneumonia is commonly caused by:",
    options: ["Mycoplasma pneumoniae", "Klebsiella pneumoniae", "Streptococcus pneumoniae", "Staphylococcus aureus"],
    answer: 0,
    explanation: "Mycoplasma pneumoniae is a leading cause of atypical pneumonia."
  },
  {
    section: "pneumonia",
    question: "The most common viral cause of pneumonia in adults is:",
    options: ["RSV", "Influenza virus", "Adenovirus", "Rhinovirus"],
    answer: 1,
    explanation: "Influenza virus is the most frequent viral cause of pneumonia in adults."
  }
 );

// === Pleural Diseases ===
questions.push(
 
  {
    section: "pleura",
    question: "Excess fluid in the pleural space is called:",
    options: ["Pneumothorax", "Pleural effusion", "Hydrothorax", "Empyema"],
    answer: 1,
    explanation: "Pleural effusion is abnormal accumulation of fluid in the pleural space."
  },
  {
    section: "pleura",
    question: "Collection of pus in the pleural space is known as:",
    options: ["Hemothorax", "Pneumothorax", "Empyema", "Pleural effusion"],
    answer: 2,
    explanation: "Empyema occurs due to bacterial infection causing pus accumulation in thepleural cavity."
  },
  {
    section: "pleura",
    question: "Air in the pleural cavity leading to lung collapse is called:",
    options: ["Pleural effusion", "Atelectasis", "Pneumothorax", "Pulmonary edema"],
    answer: 2,
    explanation: "Pneumothorax results from air entering the pleural space causing partial or total lung collapse."
  },
  {
    section: "pleura",
    question: "Blood in the pleural cavity is termed as:",
    options: ["Chylothorax", "Empyema", "Pneumothorax", "Hemothorax"],
    answer: 3,
    explanation: "Hemothorax occurs when blood accumulatesin the pleural cavity, often due to trauma or surgery."
  },
  {
    section: "pleura",
    question: "The presence of lymphatic fluid in the pleural cavity is known as:",
    options: ["Pleural effusion", "Hemothorax", "Chylothorax", "Empyema"],
    answer: 2,
    explanation: "Chylothorax occurs due to leakage of lymph(chyle) from the thoracic duct into the pleural space."
  },
  {
    section: "pleura",
    question: "The main symptom of pleural effusion is :",
    options: ["Productive cough", "Sudden wheezing", "Dyspnea", "chest wall deformity"],
    answer: 2,
    explanation: "Dyspnea (shortness of breath) occurs due to fluid compressing the lungand reducing the lung expansion."
  },
  {
    section: "pleura",
    question: "A diagnostic test used to confirm pleural effusion is:",
    options: ["ECG", "Chest X Ray", "Spirometry", "Arterial blood gas"],
    answer: 1,
    explanation: "Chest X Ray shows fluid level or opacity at the lung base, confirming pleural effusion."
  },
 {
    section: "pleura",
    question: "which of the following procedures removes the fluid from the pleural cavity? :",
    options: ["Tracheostomy", "Bronchoscopy", "Laryngoscopy", "Thoracentesis"],
    answer: 3,
    explanation: "Thoracentesis involves needle aspirationto remove pleural fluid for diagnostic or therapeutic purposes."
  },

  {
    section: "pleura",
    question: "Transudative pleural effusion is commonly seen in:",
    options: ["Tuberculosis", "Heart failure", "Pneumonia", "Malignancy"],
    answer: 1,
    explanation: "Heart failure is the most common cause of transudative pleural effusion."
  },
  {
    section: "pleura",
    question: "Exudative pleural effusion is commonly caused by:",
    options: ["Liver cirrhosis", "Tuberculosis", "Nephrotic syndrome", "Heart failure"],
    answer: 1,
    explanation: "Tuberculosis is a major cause of exudative pleural effusion."
  },
  {
    section: "pleura",
    question: "Empyema refers to:",
    options: ["Air in pleural cavity", "Pus in pleural cavity", "Blood in pleural cavity", "Fluid in pleural cavity"],
    answer: 1,
    explanation: "Empyema is accumulation of pus in the pleural space."
  },
   {
    section: "pleura",
    question: "The best initial investigation for pleural effusion is:",
    options: ["CT chest", "Chest X-ray", "MRI", "Bronchoscopy"],
    answer: 1,
    explanation: "Chest X-ray is the first-line investigation for pleural effusion."
  },
  {
    section: "pleura",
    question: "“Meniscus sign” on chest X-ray indicates:",
    options: ["Pneumothorax", "Pleural effusion", "Pulmonary fibrosis", "Emphysema"],
    answer: 1,
    explanation: "Meniscus sign is a classic radiological sign of pleural effusion."
  },
  {
    section: "pleura",
    question: "Diagnostic pleural aspiration is also called:",
    options: ["Thoracotomy", "Thoracentesis", "Bronchoscopy", "Pleurectomy"],
    answer: 1,
    explanation: "Thoracentesis is aspiration of pleural fluid for diagnostic purposes."
  },
  {
    section: "pleura",
    question: "Pneumothorax refers to:",
    options: ["Pus in pleural cavity", "Air in pleural cavity", "Fluid in pleural cavity", "Blood in pleural cavity"],
    answer: 1,
    explanation: "Pneumothorax is presence of air in the pleural cavity."
  }
 );
// === Lung Cancer & Tumors ===
questions.push(
  {
    section: "cancer",
    question: "The most common cause of lung cancer is:",
    options: ["Asbestos exposure", "Cigarette smoking", "Air pollution", "Genetic factors"],
    answer: 1,
    explanation: "Cigarette smoking is the leading cause of lung cancer."
  },
  {
    section: "cancer",
    question: "The most common type of lung cancer in nonsmokers is:",
    options: ["Small cell carcinoma", "Adenocarcinoma", "Squamous cell carcinoma", "Large cell carcinoma"],
    answer: 1,
    explanation: "Adenocarcinoma is the most common type in nonsmokers and women."
  },
  {
    section: "cancer",
    question: "Small cell carcinoma of lung is strongly associated with:",
    options: ["Asbestos exposure", "Smoking", "Radon gas", "Viral infection"],
    answer: 1,
    explanation: "Small cell carcinoma has the strongest association with smoking."
  },
  {
    section: "cancer",
    question: "Clubbing is commonly seen in:",
    options: ["Asthma", "Lung cancer", "COPD", "Pneumonia"],
    answer: 1,
    explanation: "Clubbing is frequently associated with lung cancer and ILD."
  },
  {
    section: "cancer",
    question: "The confirmatory investigation for lung cancer is:",
    options: ["CT chest", "Bronchoscopic biopsy", "MRI", "Ultrasound"],
    answer: 1,
    explanation: "Biopsy (via bronchoscopy or CT-guided) confirms the diagnosis of lung cancer."
  },
   {
    section: "cancer",
    question: "Which imaging modality is best for staging lung cancer?",
    options: ["CT chest", "MRI chest", "PET-CT", "Ultrasound"],
    answer: 2,
    explanation: "PET-CT is most accurate for staging lung cancer and detecting metastasis."
  }
  );
// === Terminology (Normal style) ===
questions.push(
  {
    section: "terminology",
    question: "Apnea means:",
    options: ["Cessation of breathing", "Difficulty swallowing", "Bleeding from nose", "Overinflation of alveoli"],
    answer: 0,
    explanation: "Apnea refers to temporary cessation of breathing."
  },
  {
    section: "terminology",
    question: "Atelectasis is defined as:",
    options: ["Collapse of alveoli", "Difficulty breathing", "Runny nose", "Coughing blood"],
    answer: 0,
    explanation: "Atelectasis is collapse of lung alveoli leading to impaired oxygen exchange."
  },
  {
    section: "terminology",
    question: "Hemoptysis is:",
    options: ["Coughing blood", "Bleeding from nose", "Dry mouth", "Difficulty swallowing"],
    answer: 0,
    explanation: "Hemoptysis means expectoration of blood in cough."
  },
  {
    section: "terminology",
    question: "Epistaxis refers to:",
    options: ["Bleeding from nose", "Cough with sputum", "Collapsed lung", "Hoarseness of voice"],
    answer: 0,
    explanation: "Epistaxis is the medical term for nosebleed."
  },
  {
    section: "terminology",
    question: "Orthopnea is:",
    options: ["Difficulty in breathing while lying flat", "Cessation of breathing", "Lung collapse", "Air in pleura"],
    answer: 0,
    explanation: "Orthopnea refers to dyspnea in supine position, common in heart failure."
  },
  {
    section: "terminology",
    question: "Xerostomia means:",
    options: ["Dryness of mouth", "Dryness of nose", "Nasal discharge", "Cough with blood"],
    answer: 0,
    explanation: "Xerostomia is dryness of mouth due to reduced salivary secretion."
  },
  {
    section: "terminology",
    question: "Rhinorrhea refers to:",
    options: ["Nasal discharge", "Nosebleed", "Cough", "Shortness of breath"],
    answer: 0,
    explanation: "Rhinorrhea is drainage of fluid from the nose."
  },
  {
    section: "terminology",
    question: "Laryngitis presents with:",
    options: ["Hoarseness of voice", "Blood in cough", "Lung fibrosis", "Pleural fluid"],
    answer: 0,
    explanation: "Laryngitis causes inflammation of vocal cords and hoarseness."
  },
  {
    section: "terminology",
    question: "Pleural friction rub is:",
    options: ["Grating sound on auscultation", "Musical wheeze", "Bubbling sound", "Silent chest"],
    answer: 0,
    explanation: "Pleural friction rub is a grating sound due to inflamed pleura."
  },
  {
    section: "terminology",
    question: "Tracheotomy is:",
    options: ["Surgical opening into trachea", "Surgical removal of lung", "Surgical chest opening", "Removal of embolus"],
    answer: 0,
    explanation: "Tracheotomy is a surgical opening in the trachea to relieve obstruction."
  }
);

// === Terminology (Reverse style) ===
questions.push(
   {
    section: "reverse",
    question: "Cessation of breathing is called:",
    options: ["Laryngitis", "Apnea", "Emphysema", "Epistaxis"],
    answer: 1,
    explanation: "Apnea refers to temporary or prolonged cessation of breathing."
  },
  {
    section: "reverse",
    question: "Collapse of the alveoli is termed:",
    options: ["Atelectasis", "Orthopnea", "Xerostomia", "Bronchospasm"],
    answer: 0,
    explanation: "Atelectasis is collapse of alveoli leading to impaired oxygen exchange."
  },
  {
    section: "reverse",
    question: "Difficulty in swallowing is:",
    options: ["Dysphagia", "Hemoptysis", "Tuberculosis", "Rhinorrhea"],
    answer: 0,
    explanation: "Dysphagia means difficulty in swallowing due to esophageal or neurological causes."
  },
  {
    section: "reverse",
    question: "Over-distended alveoli occur in:",
    options: ["Emphysema", "Apnea", "Antihistamine use", "Segmental resection"],
    answer: 0,
    explanation: "Emphysema is characterized by permanent overdistension of alveoli."
  },
  {
    section: "reverse",
    question: "Bleeding from the nose is called:",
    options: ["Epistaxis", "Orthopnea", "Xerostomia", "Embolectomy"],
    answer: 0,
    explanation: "Epistaxis is bleeding from the nasal mucosa due to trauma or hypertension."
  },
  {
    section: "reverse",
    question: "Expectoration of blood in cough is called:",
    options: ["Hemoptysis", "Atelectasis", "Laryngitis", "Bronchospasm"],
    answer: 0,
    explanation: "Hemoptysis is expectoration of blood, seen in TB and bronchiectasis."
  },
    {
    section: "reverse",
    question: "Dryness of mouth is called:",
    options: ["Xerostomia", "Epistaxis", "Tuberculosis", "Dysphagia"],
    answer: 0,
    explanation: "Xerostomia is dryness of mouth, often due to drug side effects."
  },
  {
    section: "reverse",
    question: "Removal of embolus is called:",
    options: ["Embolectomy", "Thoracotomy", "Segmental resection", "Tracheotomy"],
    answer: 0,
    explanation: "Embolectomy is surgical removal of an embolus from a blood vessel."
  }
)