import type { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../services/prisma.js";

type PropertyInput = {
  title?: unknown;
  description?: unknown;
  price?: unknown;
  bedrooms?: unknown;
  bathrooms?: unknown;
  ownerId?: unknown;
};

const propertyFields = (body: PropertyInput) => ({
  title: body.title,
  description: body.description,
  price: body.price,
  bedrooms: body.bedrooms,
  bathrooms: body.bathrooms,
  ownerId: body.ownerId,
});

const getId = (request: Request) => {
  const { id } = request.params;
  return Array.isArray(id) ? id[0] : id;
};

const isValidProperty = (
  property: ReturnType<typeof propertyFields>,
): property is {
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  ownerId: string;
} =>
  typeof property.title === "string" &&
  typeof property.description === "string" &&
  typeof property.price === "number" &&
  Number.isFinite(property.price) &&
  typeof property.bedrooms === "number" &&
  Number.isInteger(property.bedrooms) &&
  typeof property.bathrooms === "number" &&
  Number.isInteger(property.bathrooms) &&
  typeof property.ownerId === "string";

const handlePrismaError = (error: unknown, response: Response) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      response.status(404).json({ message: "Property not found" });
      return;
    }

    if (error.code === "P2003") {
      response.status(400).json({ message: "Owner does not exist" });
      return;
    }
  }

  console.error(error);
  response.status(500).json({ message: "Internal server error" });
};

export const getProperties = async (request: Request, response: Response) => {
  try {
    const id = getId(request);

    if (id) {
      const property = await prisma.property.findUnique({
        where: { id },
        include: { owner: true },
      });

      if (!property) {
        response.status(404).json({ message: "Property not found" });
        return;
      }

      response.json(property);
      return;
    }

    const properties = await prisma.property.findMany({
      include: { owner: true },
    });

    response.json(properties);
  } catch (error) {
    handlePrismaError(error, response);
  }
};

export const createProperty = async (request: Request, response: Response) => {
  const data = propertyFields(request.body as PropertyInput);

  if (!isValidProperty(data)) {
    response.status(400).json({ message: "Invalid property data" });
    return;
  }

  try {
    const property = await prisma.property.create({ data });
    response.status(201).json(property);
  } catch (error) {
    handlePrismaError(error, response);
  }
};

export const updateProperty = async (request: Request, response: Response) => {
  const data = propertyFields(request.body as PropertyInput);
  const id = getId(request);

  if (!id || !isValidProperty(data)) {
    response.status(400).json({ message: "Invalid property data" });
    return;
  }

  try {
    const property = await prisma.property.update({
      where: { id },
      data,
    });

    response.json(property);
  } catch (error) {
    handlePrismaError(error, response);
  }
};

export const deleteProperty = async (request: Request, response: Response) => {
  const id = getId(request);

  if (!id) {
    response.status(400).json({ message: "Property ID is required" });
    return;
  }

  try {
    await prisma.property.delete({
      where: { id },
    });

    response.status(204).send();
  } catch (error) {
    handlePrismaError(error, response);
  }
};
