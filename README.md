# FAQ Manager

A Wix CLI application that lets site owners create and manage FAQ sections on their Wix sites. Built with the Wix CLI framework, it combines a dashboard experience for content management with a site widget that displays the FAQ content to visitors in a clean accordion layout.

## What This App Does

FAQ Manager gives site owners a complete solution for adding frequently asked questions to their websites. From the Wix dashboard, they can organize questions into groups called sets, write answers with rich text formatting, control which items are published, and reorder them as needed. On the site itself, a custom element widget displays the selected FAQ set as an interactive accordion where visitors click a question to reveal its answer.

The app is built entirely with the Wix CLI and uses Wix Data collections as its backend, Astro API routes for server side operations, and the Wix Design System for the dashboard interface. The site widget is a React component converted to a web component using react-to-webcomponent so it runs natively inside any Wix site.

## Architecture Overview

The project is structured around three main layers that work together.

The first layer is the data layer. Two Wix Data collections store the content. The faq-sets collection holds the name of each FAQ group. The faq-items collection holds individual questions and answers along with their display order, a published flag, and a reference back to the set they belong to. These collections are scoped under the app namespace and are created automatically when the app is installed.

The second layer is the API layer. Four Astro API route files handle all server side operations. The faq-sets endpoint supports GET to fetch all sets with item counts and POST to create new sets. The faq-sets/[id] endpoint supports PUT for renaming a set and DELETE for removing a set along with all its child items. The faq-items endpoint supports GET with optional filtering by set and published status and POST for creating new items. The faq-items/[id] endpoint supports PUT for updating and DELETE for removing individual items. All endpoints use elevated permissions through the Wix auth module to access the data collections.

The third layer is the presentation layer which includes the dashboard page and the site widget. The dashboard page is a full React application using Wix Design System components like Page, Table, Card, Modal, and Button. It provides a searchable table of FAQ sets with inline item counts, a modal for creating and editing sets with their items, drag to reorder functionality, publish toggles for individual items, and a delete confirmation dialog. The site widget is a custom element that renders an accordion style FAQ display. In the Wix Editor it shows sample questions so site owners can see what the widget looks like before selecting real content. In preview and on the live site it fetches published items from the selected FAQ set using the Wix Data SDK.

## Project Structure

The source code lives in the src directory. The extensions.ts file at the root registers all extensions with the Wix app builder. Inside extensions/dashboard/pages/my-page you will find the dashboard page component, its extension registration, shared types, and supporting components for the modal, item rows, and delete confirmation. Inside extensions/site/widgets/faq-widget you will find the widget component, its settings panel, and the extension registration. The pages/api directory contains the four API route files that handle data operations.

## How the Widget Works

The FAQ widget uses the Wix site-window SDK to detect whether it is running in the Editor or on a live site. When it detects Editor mode, it renders three sample FAQ items along with a notice banner explaining that the content is just an example and can be changed from the settings panel. When it detects any other mode, it uses the Wix Data SDK to query the faq-items collection for published items belonging to the selected set, ordered by the order field.

The settings panel runs in the Wix Editor sidebar. It fetches the list of available FAQ sets from the API using httpClient.fetchWithAuth and displays them in a Dropdown component from the Wix Design System. The site owner selects a set and clicks Save, which stores the selection as a widget property using widget.setProp. This property is then passed to the widget as an HTML attribute that triggers a re-render with the real data.

## How the Dashboard Works

The dashboard page fetches all FAQ sets and their item counts on load. It displays them in a searchable table where each row shows the set name and the number of items it contains. Clicking Edit opens a modal that loads the items for that set and lets the user rename the set, add or remove questions, edit answers, toggle published status, and reorder items by adjusting the order field. Clicking Add FAQ Set opens the same modal in creation mode. All changes are persisted through the API endpoints using httpClient.fetchWithAuth for authenticated requests.

## Technologies Used

The app is built on the Wix CLI framework which uses Astro as its underlying build system. The dashboard UI uses the Wix Design System component library for a native look and feel. The site widget uses React with react-to-webcomponent for custom element conversion. Data is stored in Wix Data collections and accessed through both the Wix Data SDK on the client and elevated API routes on the server. TypeScript is used throughout the project for type safety.

## Getting Started

Clone the repository and install dependencies with npm install. Make sure you are using Node 20 or higher. Run wix dev to start the local development server. Run wix build to compile the project. Run wix preview to deploy a preview version you can test in a real Wix site. Run wix release to publish a new version of the app.

## Example Prompts for Building a Similar App

The following prompts were used as a reference when building this application with AI assistance. They can serve as a starting point for building similar Wix CLI apps that combine dashboard management with site facing widgets.

"Build a FAQ custom element widget that pulls data from two CMS collections called faq-sets and faq-items. The faq-sets collection has a name field. The faq-items collection has question, answer, order, isPublished, and a reference to the set. For the dashboard panel use Wix Design System. The panel should fetch the available sets and allow the user to select a set via dropdown. Save the selection using setProp. If in Editor mode show three sample items. In Live mode use wix-data to query the selected set and its published items. Connect everything to the existing Astro API endpoints. Make it fully responsive and ensure that everything is registered and configured."

"Create a dashboard page that manages FAQ sets and their items. Use Wix Design System components for the UI including Page, Table, Card, Modal, and Button. The page should display a searchable table of FAQ sets with item counts. Clicking a set should open a modal where you can rename it, add or remove items, edit questions and answers, toggle published status, and reorder items. Include a delete confirmation dialog that removes the set and all its child items. All data operations should go through Astro API endpoints using httpClient.fetchWithAuth."

"Create Astro API route files for FAQ sets and FAQ items. The faq-sets routes should support GET to list all sets with item counts, POST to create a set, PUT to rename a set by ID, and DELETE to remove a set and all its child items. The faq-items routes should support GET with optional filtering by set ID and published status, POST to create an item, PUT to update an item by ID, and DELETE to remove an item by ID. Use auth.elevate from wix essentials for all data operations and the items module from wix data for collection access."

"Add a settings panel for the site widget using Wix Design System. The panel should fetch available FAQ sets from the API and show them in a Dropdown. When the user selects a set and clicks Save, persist the selection using widget.setProp. Show a loading state while fetching and display the currently saved set name below the save button."
