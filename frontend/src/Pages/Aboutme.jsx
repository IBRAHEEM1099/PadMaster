import {ArrowLeftIcon } from "lucide-react";
import React from 'react'
import { Link } from 'react-router-dom';


const Aboutme = () => {

  return (
    <div className="min-h-screen bg-base-200">
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <Link to={"/"} className="btn btn-ghost mb-6" >
                <ArrowLeftIcon className="size-5" />
                Back to Notes
                </Link>
                <div className="card bg-base-100">
                    <div className="card-body">
                        <h2 className="card-title text-2xl mb-4">About me</h2>
                        <form>
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label">
                                    <span className="label-text">Name:Khan Ibrahim</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text">Currently a Student</span>
                                    <span className="label-text">Enrolled in a Diploma program</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text">My First Website Deployment</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text">My Skills:</span>
                                </label>
                            </div>
                            <div className="form-control mb-4">
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">Full Stack development</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">Linux OS</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">Cybersecurity Analyst</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">Basic Networking</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">Proficient in : C++,python,Js,Sql</span>
                                </label>
                                <label htmlFor="" className="label">
                                    <span className="label-text border-top">DevOps</span>
                                </label>
                            </div>
                            
                        </form>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Aboutme