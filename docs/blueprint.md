# **App Name**: PermSim

## Core Features:

- Directory Structure Creation: Create a pre-defined directory structure with several nested directories to simulate a real-world file system. Automates the setup for a reproducible learning environment. The structure is based on user-definable specifications using a file of instructions; user specifications support declaring users and groups as needed.
- SUID/SGID Bit Simulation: Set SUID and SGID bits on specified files and directories within the simulated file system. SUID binaries or scripts allow a regular user to execute with elevated privileges temporarily, SGID will be used to share write access to files/directories within a specific group.
- Sticky Bit Simulation: Implement sticky bits on directories to restrict file deletion/renaming to the file owner, directory owner, and root. Display to the user which file have sticky bit, and what impact it will have to permission
- ACL Simulation: Use Access Control Lists (ACLs) to define granular permissions beyond traditional Unix permissions. Allows setting permissions for specific users or groups on files/directories, enabling complex permission scenarios.
- Scenario Builder: Enable users to interactively configure permission scenarios (SUID, SGID, sticky bits, ACLs) through a guided prompt system. Suggest files and users to modify using AI, based on the overall scenario as a tool.
- Documentation Generation: Generates documentation for the permission setup that it creates, providing a guide on how the permissions work, which users and groups have what access, and example use cases.
- UI Visualization: A UI that shows, via directory tree, all the attributes associated with files and folders, as created and configured by PermSim, including which files/folders are covered by sticky bit, SUID/SGID bits, or ACLs. Color-coded for accessibility and easy comprehension.

## Style Guidelines:

- Primary color: Blue (#29ABE2), evokes trust, stability, and professionalism.
- Background color: Light gray (#F5F5F5), providing a clean and neutral backdrop to ensure readability and focus on content.
- Accent color: Green (#2ECC71), to indicate success and proper working
- Body and headline font: 'Inter', sans-serif, modern, clean, readable for a technical audience and good for both headings and text.
- Code Font: 'Source Code Pro', monospaced, to show snippets of terminal outputs.
- Simple, flat icons representing different permission types (read, write, execute, SUID, SGID, Sticky Bit) to make them readily recognizable. Icons should integrate into the overall design with a focus on clarity over ornamentation.
- Subtle transitions for state changes such as permission updates or directory expansions, using opacity and transform effects to ensure it doesn't distract from the core task of exploring Linux permissions.