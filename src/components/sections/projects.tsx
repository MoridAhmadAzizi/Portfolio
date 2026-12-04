"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { FloatingDock } from "../ui/floating-dock";
import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto px-4 pb-20">
      <SectionHeader id="projects" title="Projects" className="static mb-12" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectDialog key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}

function ProjectDialog({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger className="group block w-full min-w-0 rounded-lg text-left">
        <span className="relative block aspect-[3/2] w-full overflow-hidden rounded-lg text-white">
          <Image
            className="absolute inset-0 h-full w-full object-cover transition-transform group-hover:scale-105"
            src={project.src}
            alt=""
            width={300}
            height={300}
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/2 flex-col items-start justify-end bg-gradient-to-t from-black via-black/85 to-transparent p-6">
            <span className="text-lg">{project.title}</span>
            <span className="w-fit rounded-lg bg-white px-2 text-xs text-black">
              {project.category}
            </span>
          </span>
        </span>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-4xl flex-col gap-0 overflow-hidden rounded-2xl p-0">
        <header className="shrink-0 border-b px-5 py-4 pr-12">
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.category}</DialogDescription>
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-4 md:p-8">
          <ProjectContents project={project} />
        </div>
        <DialogFooter className="shrink-0 gap-2 border-t px-5 py-4">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button asChild>
            <Link href={project.live} target="_blank" rel="noopener noreferrer">
              Visit
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Frontend
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
        {project.skills.backend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Backend
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>
      {project.content}
    </>
  );
};
