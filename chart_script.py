import plotly.graph_objects as go
import textwrap

# Data from the provided JSON
data = {
    "elements": [
        {"feature": "Media/Gallery/Carousel", "why_matters": "Visual proof of impact, creator stories, behind-the-scenes transparency - neurodivergent users often prefer visual communication and stories over plain text", "best_practice": "5-10 slides max with manual controls, alt-text for all images, testimonials with real faces/bios", "complexity": "Medium"},
        {"feature": "Monthly Financial Reports/Ledger", "why_matters": "Builds donor trust, shows accountability, neurodivergent donors value transparency and clear data visualization", "best_practice": "Public spending breakdowns by category (program, admin, fundraising), linked charts, comparison to goals", "complexity": "Low"},
        {"feature": "Live Chat/Support Option", "why_matters": "Accessibility for users who need real-time support, especially neurodivergent individuals who may struggle with async communication", "best_practice": "Use free tools like Tawk.to (fully free) or Zendesk Chat (paid), Discord integration, knowledge base link", "complexity": "Low"},
        {"feature": "Accessibility Mode Toggle", "why_matters": "CRITICAL for neurodivergent users - dyslexia fonts, dark mode, increased font size, high contrast", "best_practice": "Dyslexia-friendly font toggle (1.5x font size, 600 font-weight), dark mode, color contrast 4.5:1+, remove justified text", "complexity": "High"},
        {"feature": "Impact Visuals/Stories", "why_matters": "Concrete examples of lives changed, funding used, tools built - more compelling than numbers alone", "best_practice": "User testimonials with photos, case studies, before/after scenarios, real quotes from creators/community members", "complexity": "Medium"},
        {"feature": "Direct Feedback/Feature Request Form", "why_matters": "Community engagement, shows you listen, neurodivergent users want agency in product direction", "best_practice": "Simple embedded form (Typeform, Google Forms), linked prominently in FAQ, track requests in public roadmap", "complexity": "Low"},
        {"feature": "Social Share Buttons", "why_matters": "Amplifies reach through organic sharing, especially powerful for TikTok/Discord communities", "best_practice": "Sticky floating buttons (Elfsight, ShareThis) with 6-8 platforms (Twitter, TikTok, Discord, LinkedIn, etc.)", "complexity": "Low"},
        {"feature": "Navigation Links", "why_matters": "Connects to main Hyperfocus Zone, other resources, GitHub repos - improves journey and cross-promotion", "best_practice": "Footer links to main site, GitHub, Discord, TikTok; breadcrumb navigation; clear hierarchy", "complexity": "Low"},
        {"feature": "Tool Showcase/Demo Section", "why_matters": "Shows what the money builds, proof of concept, inspiration for potential supporters", "best_practice": "Gallery of current tools, upcoming roadmap, live demos if possible, GitHub repo links, screenshots with alt-text", "complexity": "Medium"},
        {"feature": "Neurodivergent Accessibility Badge/Statement", "why_matters": "Signals commitment to the community, trust badge equivalent for neurodivergent-led organizations", "best_practice": "Welcome Brain Certification, SensorySafe accreditation, custom badge + statement", "complexity": "Medium"}
    ]
}

# Function to wrap text for better display
def wrap_text(text, width=60):
    return '<br>'.join(textwrap.wrap(text, width=width))

# Prepare data for table with text wrapping
features = []
why_matters = []
best_practices = []
complexities = []

for element in data["elements"]:
    features.append(wrap_text(element["feature"], 25))
    why_matters.append(wrap_text(element["why_matters"], 45))
    best_practices.append(wrap_text(element["best_practice"], 45))
    complexities.append(element["complexity"])

# Create more distinct color mapping for complexity
complexity_colors = {
    "Low": "#A5D6A7",      # Light green
    "Medium": "#FFEB8A",   # Light yellow  
    "High": "#FFCDD2"      # Light red
}

# Create cell colors based on complexity
cell_colors = []
for complexity in complexities:
    cell_colors.append(complexity_colors[complexity])

# Create the table with improved formatting
fig = go.Figure(data=[go.Table(
    columnwidth=[1.5, 3, 3, 1],  # Adjust column widths
    header=dict(
        values=['<b>Feature</b>', '<b>Why It Matters for Neurodivergent Users</b>', '<b>Best Practice Recommendations</b>', '<b>Implementation Complexity</b>'],
        fill_color='#1FB8CD',
        font=dict(color='white', size=16),
        align='left',
        height=50
    ),
    cells=dict(
        values=[features, why_matters, best_practices, complexities],
        fill_color=[['#f8f9fa']*10, ['#f8f9fa']*10, ['#f8f9fa']*10, cell_colors],
        font=dict(size=13),
        align='left',
        height=90
    )
)])

fig.update_layout(
    title="Missing Elements: Hyperfocus Empire Support Page",
    font=dict(family="Arial, sans-serif"),
    showlegend=False
)

# Save as both PNG and SVG
fig.write_image("hyperfocus_elements_table.png")
fig.write_image("hyperfocus_elements_table.svg", format="svg")

fig.show()