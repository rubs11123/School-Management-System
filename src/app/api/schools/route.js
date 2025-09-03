import { NextRequest, NextResponse } from 'next/server';
import { writeFile, readFile } from 'fs/promises';
import path from 'path';

// Temporary file-based storage (for testing without MySQL)
const SCHOOLS_FILE = path.join(process.cwd(), 'data', 'schools.json');

// Ensure data directory exists
async function ensureDataDir() {
    try {
        const dataDir = path.join(process.cwd(), 'data');
        const fs = await import('fs');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
    } catch (error) {
        console.log('Creating data directory...');
    }
}

// Read schools from file
async function readSchools() {
    try {
        await ensureDataDir();
        const data = await readFile(SCHOOLS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array
        return [];
    }
}

// Write schools to file
async function writeSchools(schools) {
    await ensureDataDir();
    await writeFile(SCHOOLS_FILE, JSON.stringify(schools, null, 2));
}

export async function POST(request) {
    try {
        const formData = await request.formData();

        const name = formData.get('name');
        const address = formData.get('address');
        const city = formData.get('city');
        const state = formData.get('state');
        const contact = formData.get('contact');
        const email_id = formData.get('email_id');
        const image = formData.get('image');

        // Validate required fields
        if (!name || !address || !city || !state || !contact || !email_id) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        let imagePath = null;

        // Handle image upload
        if (image && image.size > 0) {
            try {
                const bytes = await image.arrayBuffer();
                const buffer = Buffer.from(bytes);

                // Generate unique filename
                const timestamp = Date.now();
                const fileName = `${timestamp}-${image.name}`;
                const filePath = path.join(process.cwd(), 'public', 'schoolImages', fileName);

                await writeFile(filePath, buffer);
                imagePath = `/schoolImages/${fileName}`;
            } catch (imageError) {
                console.error('Error uploading image:', imageError);
                // Continue without image if upload fails
            }
        }

        // Read existing schools
        const schools = await readSchools();

        // Create new school object
        const newSchool = {
            id: schools.length > 0 ? Math.max(...schools.map(s => s.id)) + 1 : 1,
            name,
            address,
            city,
            state,
            contact,
            email_id,
            image: imagePath,
            created_at: new Date().toISOString()
        };

        // Add to schools array
        schools.push(newSchool);

        // Save to file
        await writeSchools(schools);

        return NextResponse.json(
            { message: 'School added successfully', id: newSchool.id },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error adding school:', error);
        return NextResponse.json(
            { error: `Failed to add school: ${error.message}` },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const schools = await readSchools();
        return NextResponse.json(schools);
    } catch (error) {
        console.error('Error fetching schools:', error);
        return NextResponse.json(
            { error: `Failed to fetch schools: ${error.message}` },
            { status: 500 }
        );
    }
}
