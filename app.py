from flask import Flask, render_template, request, flash, redirect, url_for
from flask import send_from_directory
import os
import resend
import base64

app = Flask(__name__)
app.secret_key = 'super_secret_key' # Flash messages ke liye zaroori hai
resend.api_key = os.environ.get("RESEND_API_KEY")
# Resume Data
RESUME = {
    "name": "Akash Kumar Paswan",
    "title": "Electronic Engineer | Robotics | Programmer | AI/ML | QA",
    "email": "Akashpassi99@gmail.com",
    "phone": "+91 8755954409",
    "location": "R.K. Puram, Tarlaadhoiwala, Dehradun",
    "about": "Hello, I'm Akash, an electronic engineer passionate about creating innovative solutions. Skilled in Robotics, Embedded Systems, programming, circuit design etc, I enjoy designing electronic systems that solve real-world problems. I am committed to keeping up with the newest technology trends and am excited to use my skills on important projects.",
    "education": [
        {"degree": "Diploma in Electronic Engineering", "institute": "Govt. Polytechnic Dehradun", "year": ""},
        {"degree": "Electrician Trade", "institute": "Mahadev Pvt. ITI, Haridwar", "year": ""},
        {"degree": "High School (CBSE)", "institute": "Shri Guru Ram Rai Public School, Dehradun", "year": ""}
    ],
    "skills": {
        "Electronics & Hardware": "Analog & Digital Circuits, PCB Design, Embedded Systems, IoT, Robotics, Sensor Interfacing, Microcontrollers (ESP32, ATmega328P, etc.)",
        "Programming & Automation": "Python, C Programming, Machine Learning, AI (CNN, Defect Detection), Data Analysis",
        "Quality Engineering": "RCA, 7 QC Tools, 8D Methodology, PFMEA, Control Plan, PDCA, 5S, Kaizen",
        "Leadership": "Manpower Planning, Team Handling, Operator Training, Cross-Functional Coordination"
    },
    "experience": [

        {
            "role": "Self-Employed (Freelance Electronics Projects)",
            "company": "Freelance",
            "duration": "2023 - Present | Project-Based",
            "points": [
                "Independently developed electronics-based automation, robotics, and embedded systems projects.",
                "Designed custom Printed Circuit Boards (PCBs) and developed electronic circuits for various applications.",
                "Worked with Arduino, ESP32, and ESP8266 microcontrollers for embedded system development.",
                "Programmed microcontrollers using Embedded C/C++ for hardware control and automation.",
                "Integrated sensors, actuators, motors, and control modules into prototype systems.",
                "Developed IoT-based prototypes with wireless communication and remote monitoring capabilities.",
                "Built Python-based applications and automation scripts for technical applications.",
                "Developed web-based applications and interactive dashboards using Python, Flask, and Streamlit.",
                "Integrated electronic hardware with software applications for real-time data monitoring and control.",
                "Performed circuit debugging, hardware troubleshooting, software testing, and functional validation.",
                "Used Python libraries such as NumPy and Pandas for data processing and analysis.",
                "Managed project development independently, from requirement analysis and design to prototyping, testing, and implementation."
            ]
        },
        {
            "role": "Assistant Team Leader - FQC/OQC",
            "company": "ATL Battery Technology Pvt. Ltd., Bawal, Haryana",
            "duration": "August 2024 - October 2025",
            "points": [
                "Managed daily manpower planning, assigned tasks to operators, and ensured smooth production line operations.",
                "Managed shift activities according to production plans to achieve daily production targets.",
                "Conducted Cross-Functional Team (CFT) alignment and coordinated with concerned departments to resolve issues.",
                "Implemented immediate Block Actions whenever defects or abnormalities were detected to prevent defective cells from moving further in the process.",
                "Handled customer audits at internal plants and coordinated timely closure of identified issues.",
                "Trained and guided operators to improve defect identification and ensure compliance with standard work procedures.",
                "Conducted daily line audits and inspections to verify compliance with SOPs and process parameters.",
                "Prepared Prime Yield defect reports and analysis charts to monitor trends and identify improvement areas."
            ]
        },
        {
            "role": "Assistant Team Leader - IPQC",
            "company": "ATL Battery Technology Pvt. Ltd., Bawal, Haryana",
            "duration": "November 2025 - Present",
            "points": [
                "Conduct IPQC process audits to ensure compliance with SOPs, control plans, and quality standards.",
                "Perform machine audits to verify equipment condition, calibration status, and process readiness.",
                "Verify critical process parameters through SPC, MES, and machine parameter monitoring to ensure product quality and process stability.",
                "Monitor Statistical Process Control (SPC) charts and investigate abnormal trends to prevent potential quality issues.",
                "Conduct rework audits and verify reworked materials before releasing them for production.",
                "Support New Product Introduction (NPI) activities and ensure a smooth transition from NPI to Mass Production (MP).",
                "Perform First Article Inspection (FAI) and process validation during model changeovers.",
                "Verify instrument calibration status and conduct daily instrument spot checks.",
                "Monitor electrolyte replacement activities, water content, and chemical change records.",
                "Conduct 5S audits and ensure compliance with workplace organization standards.",
                "Review MRB status, dynamic sampling, material hold/release, and segregation activities.",
                "Track NCRs and ODS issues and follow up with responsible departments for timely closure.",
                "Prepare daily quality reports, shift handover reports, and KPI monitoring reports.",
                "Coordinate with Production, ME, PE, and QA teams for root cause analysis and corrective actions.",
                "Participate in internal audits, risk management activities, and continuous quality improvement projects."
            ]
        }
    ]
}

# Mere Projects
PROJECTS = [
    {
        "title": "AI Robotic Arm",
        "desc": "A smart robotic arm that uses Artificial Intelligence to reads human hand movements or poses using computer vision or motion sensors and translates them into joint angles, end-effector positions, or speed commands for a robotic arm.",
        "tech": ["Python", "AI/ML", "Robotics", "Embedded"]
    },
    {
        "title": "3D Printer",
        "desc": "A custom-built 3D printer that creates physical objects from plastic. It is small in size but prints fast and with good detail.",
        "tech": ["Hardware", "3D Printing", "CAD"]
    },
    {
        "title": "IoT Home Automation",
        "desc": "A smart home system that lets you control your home appliances (like lights and fans) using your mobile phone over the internet, saving electricity.",
        "tech": ["IoT", "ESP32/ESP8266", "C"]
    },
    {
        "title": "Bots (Line Follower, Obstacle Avoidance, Mobile Controlled)",
        "desc": "Built several small robots that can follow a black line, detect and avoid obstacles in their path, or be driven remotely using a mobile phone.",
        "tech": ["Robotics", "Sensors", "Microcontrollers"]
    },
    {
        "title": "EMPTX (Employee Performance & Attendance Tracking App)",
        "desc": "A mobile app that helps managers track employee attendance, check their daily work performance, and daily KPI monitoring.",
        "tech": ["Flutter", "Android", "Dart"]
    },
    {
        "title": "Smart QA Toolkit (Quality Analytics & Monitoring Web App)",
        "desc": "Developed a Python-based web application for quality analysis, production monitoring, defect tracking, and shift-wise performance dashboards.",
        "tech": ["Python", "Streamlit", "Pandas", "Plotly", "Excel", "Data Analytics"]
    }

]

SURVEY = [
    {
        "title": "How Do You Spend Your Free Time? (Survey)",
        "desc": "A quick 3-minute survey to understand how people spend their free time and which apps they use. Just answer 10 simple questions. Your response will help in building better solutions for daily life.",
        "link": "https://docs.google.com/forms/d/e/1FAIpQLSc4yDiir-HdXn_lwW4UHd6nV6BxHyl00lW8iCApNplo_zePGA/viewform?usp=header",
        "icon": "fas fa-clipboard-list",
        "tags": ["Survey", "Free Time", "Research", "Google Form"]
    }
]

APPS = [
    {
        "name": "EMPTX (Employee Management & Performance Tracking App)", # Ya apni nayi app ka naam
        "desc": "Developed an Android and iOS app for employee management, attendance tracking, and KPI-based performance monitoring.",
        "tags": ["Flutter", "Android", "iOS", "Dart"],
        "apk_link": "/static/emptX.apk",       # Yahan apni APK file ka naam dalein
        "ios_link": "/static/emptX.apk", # Yahan iOS ka link dalein
        "type": "app"
    },
    {
        "name": "Smart QA Toolkit (Quality Analytics & Monitoring Web App)",
        "desc": "Developed a Python-based web application for manufacturing quality analysis, production monitoring, defect tracking, and shift-wise performance dashboards.",
        "tech": ["Python", "Streamlit", "Pandas", "Plotly", "Excel", "Data Analytics"],
        "apk_link": "https://apps.akashpaswan.com/",  # Web app hai toh APK nahi hai
        # "ios_link": "https://apps.akashpaswan.com/"   # Web app hai toh iOS nahi hai
        "type": "web"
    }
]

# (Excel Templates)
RESOURCES = [
    {
        "title": "Cpk Report (Process Capability)",
        "desc": "A smart template to check if your process is capable of meeting specifications (LSL & USL). Just enter 32 actual measurements, and it will automatically calculate Mean, Standard Deviation, Cp, Cpk, and tell you if the process is capable or needs improvement.",
        "file_name": "CPK_Report.xlsx",
        "icon": "fas fa-chart-area",
        "tags": ["Cpk", "Process Capability", "SPC", "Excel"]
    },
    {
        "title": "Xbar-R Control Chart",
        "desc": "An easy-to-use template to check if your product dimensions (like cell width, thickness etc) are stable. Just enter your readings, and the sheet will automatically create a graph to show if the process is going out of control.",
        "file_name": "Xbar-R_chart.xlsx",
        "icon": "fas fa-chart-line",
        "tags": ["SPC", "Quality Control", "Excel", "Statistics"]
    },
    {
        "title": "Daily Quality Dashboard",
        "desc": "Interactive quality dashboard to track how many units were produced, how many were rejected (NG), and who had the highest defects, all shown in easy charts.",
        "file_name": "DailyQuality_Dashboard.xlsx",
        "icon": "fas fa-chart-pie",
        "tags": ["QA Dashboard", "KPI", "Pareto", "Excel"]
    },
    {
        "title": "FAI Time Tracking Log",
        "desc": "A simple timer tracker for First Article Inspections(FAI). Just enter your start and end times. It will automatically calculate exactly how many minutes each inspection step took.",
        "file_name": "FAI_TimeTracker.xlsx",
        "icon": "fas fa-stopwatch",
        "tags": ["FAI", "Inspection", "Time Tracking", "QA"]
    },
    {
        "title": "5A Report Generator",
        "desc": "Create a 5A report (Block, Failure, Corrective, Preventive, Systematic). Just fill in the details, attach photos, and print or save as PDF.",
        "file_name": None,  # Excel nahi hai
        "url": "/5A_report",  # Link to the tool
        "icon": "fas fa-clipboard-check",
        "tags": ["5A Report", "QA Form", "Web Tool", "PDF"]
    }
]


@app.route('/sitemap.xml')
def sitemap():
    return send_from_directory('static', 'sitemap.xml', mimetype='application/xml')

@app.route('/robots.txt')
def robots():
    return send_from_directory('static', 'robots.txt', mimetype='text/plain')

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/survey')
def survey():
    return render_template('survey.html', survey=SURVEY)

@app.route('/projects')
def projects():
    return render_template('projects.html', projects=PROJECTS)

@app.route('/apps')
def apps():
    return render_template('apps.html', apps=APPS)

@app.route('/resume')
def resume():
    return render_template('resume.html', resume=RESUME)

@app.route('/resources')
def resources():
    return render_template('resources.html', resources=RESOURCES)

@app.route('/new-year-2027')
def new_year_index():
    return render_template('new_year_index.html')

@app.route('/5A_report')
def report_5A():
    return render_template('5A_report.html')

app.config['MAX_CONTENT_LENGTH'] = 25 * 1024 * 1024   # total upload 25 MB se zyada nahi

SECTIONS = ["problem", "block", "failure", "corrective", "preventive", "systematic"]

@app.route('/generate-5A', methods=['POST'])
def generate_5a():
    data = request.form.to_dict()
    photos = {}
    for key in SECTIONS:
        photos[key] = []
        for f in request.files.getlist(key + "_photos"):

            if f.filename == "":
                continue

            if f.mimetype not in ("image/jpeg", "image/png", "image/webp"):
                continue
            raw = f.read()                                  # bytes (sirf ek baar padho)
            text = base64.b64encode(raw).decode("utf-8")    # bytes -> text
            photos[key].append("data:" + f.mimetype + ";base64," + text)
    print("DEBUG counts:", {k: len(v) for k, v in photos.items()})
    return render_template('5A_result.html', data=data, photos=photos)

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        message = request.form.get('message')

        try:
            # Resend API se email bhejna
            resend.Emails.send({
                "from": "onboarding@resend.dev",  # Yeh default testing sender hai
                "to": "akashpassi99@gmail.com",  # Jahan email aani chahiye
                "subject": f"New Portfolio Message from {name}",
                "html": f"<p><strong>Name:</strong> {name}</p><p><strong>Email:</strong> {email}</p><p><strong>Message:</strong><br>{message}</p>"
            })
            flash("Thank you! Aapka message successfully send ho gaya hai.", "success")
        except Exception as e:
            print(f"Error: {e}")  # Terminal mein error dikhega
            flash("Sorry, message send nahi ho paya. Please try again later.", "danger")

        return redirect(url_for('contact'))
    return render_template('contact.html')

if __name__ == '__main__':
    app.run(debug=True)