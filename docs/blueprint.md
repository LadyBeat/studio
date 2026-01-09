# **App Name**: Requisitions Insights

## Core Features:

- Key Metrics Display: Display total requisitions, pending authorizations, pending purchase orders (OC), and requisitions requiring attention (delayed > 3 days and pending OC).
- Cycle Time Analysis: Calculate and display average cycle times between requisition submission and authorization, authorization and purchase order, and total cycle time.
- Spending Breakdown: Show the distribution of requisitions by spending type (Monthly, Direct, Other) using a pie chart.
- User Backlog Identification: Identify and display the top users with pending requisitions and the number of requisitions each has pending.
- Critical Requisitions Table: Provide a detailed table of critical requisitions (delay > 3 days and pending OC) including branch, requisition type, ID, user, submission date, authorization date, OC date, total delay (days), authorization delay (days), and purchase order delay (days).
- Dashboard Filtering: Implement global filters for branch, user (searchable), requisition status ("Pending"), and date ranges to affect all dashboard components.
- Intelligent Insights: Generative AI analyzes requisition data to highlight anomalies, predict potential delays based on historical data, and suggest optimizations in the procurement process, displayed via tool tips and alerts within the dashboard.

## Style Guidelines:

- Primary color: Dark blue (#2C3E50) to convey trust and professionalism, fitting for a business dashboard. Derived from concepts of technology, business intelligence and clarity.
- Background color: Light gray (#F4F6F6), desaturated shade of the primary color, creating a clean and modern backdrop that is suitable for light mode.
- Accent color: A lighter, brighter blue-green (#3498DB), analogous to the primary hue, used for interactive elements and data visualizations to draw attention without overwhelming.
- Body and headline font: 'Inter', a sans-serif font, will be used to ensure clarity, readability and maintain a modern aesthetic, suitable for displaying numbers.
- Use a set of minimalist, consistent icons to represent different requisition statuses and data categories, ensuring quick visual comprehension.
- Employ a balanced layout with sufficient white space to avoid clutter and ensure information is easily digestible. Organize elements in a logical flow, guiding the user through the key insights.
- Incorporate subtle transitions and animations when data updates or filters are applied to provide visual feedback and enhance user engagement without being distracting.